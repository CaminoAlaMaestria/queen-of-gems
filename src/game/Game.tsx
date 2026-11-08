import { Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { QueenIcon } from "./QueenIcon";
import { QrReward } from "./QrReward";
import {
  LEVELS, WORLDS, getLevel, N, k, doMove, guardAttacks, hiveTick, initLevel, knightAttacks, queenMoves, royalRay,
  type Kind, type S,
} from "./engine";

const GLYPH: Record<Kind, string> = {
  root: "🌿", pond: "", dew: "💧", pest: "🐛", beetle: "🪲", gem: "💎", rook: "♜", bishop: "♝", wasp: "🐝",
};
const STORE = "dama-arcade-progress";

type Progress = { unlocked: number; best: Record<number, number> };

export function Game() {
  const [screen, setScreen] = useState<"home" | "map" | "play">("home");
  const [prog, setProg] = useState<Progress>({ unlocked: 0, best: {} });
  const [s, setS] = useState<S | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORE);
      if (raw) setProg(JSON.parse(raw));
    } catch { /* ignore */ }
  }, []);

  const start = (lv: number) => { setS(initLevel(lv)); setScreen("play"); };

  // timers
  useEffect(() => {
    if (!s || s.status !== "playing" || screen !== "play") return;
    if (s.world === 0) {
      const id = setInterval(() => setS((p) => p && p.status === "playing"
        ? (p.time <= 1 ? { ...p, time: 0, status: "lost" } : { ...p, time: p.time - 1 }) : p), 1000);
      return () => clearInterval(id);
    }
    if (s.world === 2) {
      const id = setInterval(() => setS((p) => (p ? hiveTick(p) : p)), getLevel(s.level).speed);
      return () => clearInterval(id);
    }
    return undefined;
  }, [s?.level, s?.status, s?.world, screen]);

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.code === "Space") { e.preventDefault(); setS((p) => (p ? royalRay(p, Date.now()) : p)); }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, []);

  // save progress on win
  useEffect(() => {
    if (!s || s.status !== "won") return;
    setProg((p) => {
      const n: Progress = {
        unlocked: Math.max(p.unlocked, Math.min(s.level + 1, LEVELS.length - 1)),
        best: { ...p.best, [s.level]: Math.max(p.best[s.level] ?? 0, s.score) },
      };
      localStorage.setItem(STORE, JSON.stringify(n));
      return n;
    });
  }, [s?.status]);

  if (screen === "home") return <Home onPlay={() => setScreen("map")} />;
  if (screen === "map" || !s) return <MapScreen prog={prog} onPick={start} onBack={() => setScreen("home")} />;
  return (
    <Play
      s={s}
      onMove={(to) => setS((p) => (p ? doMove(p, to, Date.now()) : p))}
      onRay={() => setS((p) => (p ? royalRay(p, Date.now()) : p))}
      onRetry={() => start(s.level)}
      onNext={() => start(Math.min(s.level + 1, LEVELS.length - 1))}
      onMap={() => setScreen("map")}
      isLast={s.level === LEVELS.length - 1}
    />
  );
}

function Home({ onPlay }: { onPlay: () => void }) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8 px-6 text-center">
      <QueenIcon className="h-44 w-44 animate-[float_3s_ease-in-out_infinite] drop-shadow-[0_0_40px_var(--glow)]" />
      <div>
        <p className="font-display text-sm tracking-[0.4em] text-accent">ARCADE DE AJEDREZ</p>
        <h1 className="font-display text-5xl text-primary sm:text-7xl">DAMA RUSH</h1>
        <p className="mx-auto mt-4 max-w-md text-muted-foreground">
          Domina la pieza más poderosa del tablero: filas, columnas y diagonales sin límite, capturas en combo,
          dobles amenazas, clavadas y defensa por oleadas.
        </p>
      </div>
      <button onClick={onPlay} className="font-display rounded-full bg-primary px-10 py-4 text-xl text-primary-foreground shadow-[0_0_30px_var(--glow)] transition hover:scale-105">
        JUGAR
      </button>
      <nav className="flex gap-4 text-sm text-muted-foreground">
        <Link to="/recursos" className="hover:text-foreground">Recursos de tienda</Link>
        <Link to="/politica-de-privacidad" className="hover:text-foreground">Privacidad</Link>
      </nav>
    </main>
  );
}

function MapScreen({ prog, onPick, onBack }: { prog: Progress; onPick: (l: number) => void; onBack: () => void }) {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <div className="mb-8 flex items-center gap-3">
        <button onClick={onBack} className="rounded-md border border-border px-3 py-1 text-sm text-muted-foreground hover:text-foreground">← Inicio</button>
        <QueenIcon className="h-10 w-10" />
        <h1 className="font-display text-3xl text-primary">Mapa de reinos</h1>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {WORLDS.map((w, wi) => (
          <section key={w.id} data-world={w.id} className="rounded-2xl border border-border bg-tile-b/40 p-5">
            <div className="text-4xl">{w.emoji}</div>
            <h2 className="font-display mt-2 text-lg text-world">{w.name}</h2>
            <p className="mb-4 text-sm text-muted-foreground">{w.sub}</p>
            <div className="flex flex-col gap-2">
              {LEVELS.map((l, i) => l.world === wi && (
                <button key={i} disabled={i > prog.unlocked} onClick={() => onPick(i)}
                  className="flex items-center justify-between rounded-lg bg-card px-3 py-2 text-left text-sm transition enabled:hover:bg-tile-a/60 disabled:opacity-40">
                  <span>{i > prog.unlocked ? "🔒 " : ""}{i + 1}. {l.name}</span>
                  <span className="font-display text-xs text-primary">{prog.best[i] ?? ""}</span>
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>
      <section className="mt-10">
        <h2 className="font-display mb-1 text-2xl text-primary">Mis mejoras de Dama</h2>
        <p className="mb-4 text-sm text-muted-foreground">Cada nivel superado da un QR con una mejora mayor para la Dama. Cópialo o descárgalo para usarlo en Chess Club Manager.</p>
        {Object.keys(prog.best).length === 0 ? (
          <p className="text-sm text-muted-foreground">Supera tu primer nivel para conseguir tu primera mejora.</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {Object.keys(prog.best).map(Number).sort((a, b) => a - b).map((lv) => <QrReward key={lv} level={lv} />)}
          </div>
        )}
      </section>
    </main>
  );
}

function Play({ s, onMove, onRay, onRetry, onNext, onMap, isLast }: {
  s: S; onMove: (k: string) => void; onRay: () => void; onRetry: () => void; onNext: () => void; onMap: () => void; isLast: boolean;
}) {
  const L = getLevel(s.level);
  const W = WORLDS[s.world];
  const legal = useMemo(() => new Set(queenMoves(s.q, s.ents)), [s.q, s.ents]);
  const danger = useMemo(
    () => (s.world === 0 ? knightAttacks(s.ents) : s.world === 1 ? guardAttacks(s.ents) : new Set<string>()),
    [s.ents, s.world],
  );
  const now = Date.now();

  return (
    <main data-world={W.id} className="mx-auto flex min-h-screen max-w-5xl flex-col gap-4 px-3 py-4 lg:flex-row lg:items-start">
      <div className="flex-1">
        <div className="mb-3 flex flex-wrap items-center gap-2 text-sm">
          <button onClick={onMap} className="rounded-md border border-border px-3 py-1 text-muted-foreground hover:text-foreground">← Mapa</button>
          <span className="font-display text-world">{W.name}</span>
          <span className="text-muted-foreground">· Nivel {s.level + 1}: {L.name}</span>
        </div>
        <div className="relative mx-auto aspect-square w-full max-w-[600px] overflow-hidden rounded-2xl border-4 border-tile-b shadow-[0_0_50px_var(--glow)]">
          <div className="grid h-full w-full grid-cols-8 grid-rows-8">
            {Array.from({ length: N * N }, (_, i) => {
              const r = Math.floor(i / N), c = i % N, key = k(r, c);
              const e = s.ents[key];
              const isQ = s.q.r === r && s.q.c === c;
              const isLegal = legal.has(key);
              const isDanger = danger.has(key) && !isQ;
              const trail = s.trail[key] && now - s.trail[key] < 4000;
              const cell = s.cells.includes(key);
              return (
                <button key={key} onClick={() => onMove(key)} disabled={!isLegal}
                  className={`relative flex items-center justify-center text-[min(6vw,2.4rem)] ${(r + c) % 2 ? "bg-tile-b" : "bg-tile-a"} ${e === "pond" ? "!bg-pond" : ""} ${isLegal ? "cursor-pointer" : ""}`}>
                  {isDanger && <span className="absolute inset-0 bg-danger/30" />}
                  {cell && <span className="absolute inset-1 rounded-md bg-honey/40 text-center text-[min(5vw,2rem)] leading-[1]">🍯</span>}
                  {trail && <span className="absolute text-[min(3vw,1rem)] opacity-70">🌸</span>}
                  {isLegal && !e && <span className="absolute h-[22%] w-[22%] rounded-full bg-world/70" />}
                  {isLegal && e && <span className="absolute inset-1 rounded-full ring-4 ring-world" />}
                  {e && e !== "pond" && (
                    <span className={`relative ${e === "rook" || e === "bishop" ? "text-guard drop-shadow" : ""} ${e === "wasp" ? "animate-pulse" : ""}`}>{GLYPH[e]}</span>
                  )}
                  {isQ && <QueenIcon className="relative h-[85%] w-[85%] drop-shadow-[0_0_10px_var(--glow)]" />}
                </button>
              );
            })}
          </div>
          {s.msg && s.status === "playing" && (
            <div key={s.msg.id} className="font-display pointer-events-none absolute inset-x-0 top-1/3 animate-[pop_1.2s_ease-out_forwards] text-center text-3xl text-primary [text-shadow:0_3px_0_var(--queen-ink)]">
              {s.msg.text}
            </div>
          )}
          {s.status !== "playing" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 overflow-auto bg-background/90 p-6 text-center backdrop-blur-sm">
              {s.status !== "won" && <QueenIcon className="h-24 w-24" />}
              <h2 className="font-display text-4xl text-primary">{s.status === "won" ? "¡NIVEL SUPERADO!" : "¡JAQUE!"}</h2>
              <p className="font-display text-2xl">{s.score} pts</p>
              {s.status === "won" && <QrReward level={s.level} compact />}
              {s.status === "lost" && <p className="text-muted-foreground">Inténtalo de nuevo: busca casillas seguras y encadena capturas.</p>}
              <div className="flex gap-3">
                <button onClick={onRetry} className="rounded-full border border-border px-5 py-2">Reintentar</button>
                {s.status === "won" && !isLast && <button onClick={onNext} className="font-display rounded-full bg-primary px-6 py-2 text-primary-foreground">Siguiente →</button>}
                <button onClick={onMap} className="rounded-full border border-border px-5 py-2">Mapa</button>
              </div>
            </div>
          )}
        </div>
      </div>

      <aside className="flex w-full flex-col gap-3 lg:w-72">
        <div className="grid grid-cols-2 gap-2">
          <Stat label="Puntos" value={s.score} />
          <Stat label="Combo" value={s.combo > 1 && now - s.lastCap < 2500 ? `x${s.combo}` : "—"} />
          {s.world !== 2 && <Stat label="Vidas" value={"♥".repeat(Math.max(0, s.lives))} />}
          {s.world === 0 && <Stat label="Tiempo" value={`${s.time}s`} />}
          {s.world === 1 && <Stat label="Movimientos" value={`${s.moves}/${L.moves}`} />}
          {s.world === 2 && <Stat label="Panales" value={"🍯".repeat(Math.max(0, s.hp))} />}
          {s.world === 2 && <Stat label="Oleada" value={`${s.wave}/${L.waves}`} />}
        </div>
        {s.world === 2 && (
          <div className="rounded-xl bg-card p-3">
            <div className="mb-1 flex justify-between text-xs text-muted-foreground"><span>IMPULSO REAL</span><span>{s.impulse}%</span></div>
            <div className="h-3 overflow-hidden rounded-full bg-muted">
              <div className="h-full bg-primary transition-all" style={{ width: `${s.impulse}%` }} />
            </div>
            <button onClick={onRay} disabled={s.impulse < 100}
              className="font-display mt-3 w-full rounded-lg bg-accent py-2 text-accent-foreground disabled:opacity-40">⚡ RAYO REAL (espacio)</button>
          </div>
        )}
        <div className="rounded-xl border border-border bg-card p-4 text-sm leading-relaxed">
          <p className="font-display mb-1 text-xs tracking-widest text-world">LECCIÓN</p>
          {L.tip}
        </div>
        <div className="rounded-xl bg-card/60 p-3 text-xs text-muted-foreground">
          Puntos de color = casillas a las que puede ir la Dama. Anillo = pieza que puede comer.
          {s.world !== 2 && " Rojo = casillas atacadas por el enemigo."}
        </div>
      </aside>
    </main>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-xl bg-card p-3">
      <div className="text-[10px] tracking-widest text-muted-foreground">{label.toUpperCase()}</div>
      <div className="font-display truncate text-xl text-primary">{value}</div>
    </div>
  );
}
