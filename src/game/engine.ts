export const N = 8;
export type Pos = { r: number; c: number };
export type Kind = "root" | "pond" | "dew" | "pest" | "beetle" | "gem" | "rook" | "bishop" | "wasp";
export type Ents = Record<string, Kind>;
export type World = 0 | 1 | 2;

export const k = (r: number, c: number) => `${r},${c}`;
export const unk = (s: string): Pos => {
  const [r = 0, c = 0] = s.split(",").map(Number);
  return { r, c };
};
const inB = (r: number, c: number) => r >= 0 && c >= 0 && r < N && c < N;

type V = [number, number];
export const DIRS: V[] = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
const ROOK = DIRS.slice(0, 4);
const BISHOP = DIRS.slice(4);
const KNIGHT: V[] = [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]];

const CAPTURABLE: Record<Kind, boolean> = {
  root: false, pond: false, dew: true, pest: true, beetle: true, gem: true, rook: true, bishop: true, wasp: true,
};
export const POINTS: Partial<Record<Kind, number>> = {
  dew: 50, pest: 80, beetle: 200, gem: 120, rook: 250, bishop: 250, wasp: 60,
};

export type Level = {
  world: World;
  name: string;
  tip: string;
  dew?: number; pests?: number; roots?: number; beetles?: number; time?: number;
  gems?: number; rooks?: number; bishops?: number; moves?: number;
  waves?: number; perWave?: number; speed?: number; cells?: number;
};

export const WORLDS = [
  { id: "garden", name: "El Laberinto Botánico", sub: "Reina de las Espinas", emoji: "🌸" },
  { id: "museum", name: "El Golpe al Museo", sub: "Dobles amenazas y clavadas", emoji: "💎" },
  { id: "hive", name: "Asedio en la Colmena", sub: "Defensa por oleadas", emoji: "🐝" },
] as const;

export const getLevel = (i: number): Level => LEVELS[i] ?? LEVELS[0]!;
export const LEVELS: Level[] = [
  { world: 0, name: "Senderos rectos", tip: "La Dama se desliza por filas y columnas tantas casillas como quiera. Recoge todas las gotas de rocío 💧.", dew: 6, pests: 0, roots: 4, beetles: 0, time: 60 },
  { world: 0, name: "Diagonales en flor", tip: "¡También en diagonal! 8 direcciones, distancia ilimitada. Para comer, termina el movimiento sobre la pieza. Encadena capturas rápidas para combos.", dew: 6, pests: 4, roots: 7, beetles: 0, time: 60 },
  { world: 0, name: "Escarabajos saltarines", tip: "Los escarabajos 🪲 saltan en L como el caballo. Nunca acabes en una casilla roja: ¡te pican! Puedes comerlos si llegas a ellos.", dew: 6, pests: 4, roots: 7, beetles: 3, time: 75 },
  { world: 1, name: "Doble amenaza", tip: "Roba todas las joyas 💎. Los guardias ♜ vigilan filas/columnas y ♝ diagonales: no te pares en su línea. Atacar dos objetivos a la vez da bonus.", gems: 4, rooks: 1, bishops: 1, moves: 12 },
  { world: 1, name: "La clavada", tip: "Si un guardia está en tu línea con una joya justo detrás, está CLAVADO: bonus. Puedes comerte un guardia si ningún otro protege su casilla.", gems: 5, rooks: 2, bishops: 1, moves: 13 },
  { world: 1, name: "Dominio a distancia", tip: "La Dama domina desde lejos. Ataca sin ponerte a tiro y planifica: los movimientos son limitados.", gems: 6, rooks: 2, bishops: 2, moves: 14 },
  { world: 2, name: "Primer zumbido", tip: "Las avispas 🐝 vuelan hacia los panales 🍯. Captúralas a distancia o repliégate para interceptarlas. Capturas llenan el Impulso Real: ¡pulsa ESPACIO para el Rayo Real!", waves: 3, perWave: 4, speed: 1300, cells: 2 },
  { world: 2, name: "Enjambre", tip: "Más panales que custodiar. Colócate en casillas que vigilen varios panales a la vez.", waves: 3, perWave: 6, speed: 1100, cells: 3 },
  { world: 2, name: "La Reina contra la Reina", tip: "Oleadas frenéticas. Ataca, repliégate y guarda el Rayo Real para cuando haya varias avispas en tus líneas.", waves: 4, perWave: 8, speed: 900, cells: 4 },
];

export function queenMoves(q: Pos, ents: Ents): string[] {
  const out: string[] = [];
  for (const [dr, dc] of DIRS) {
    let r = q.r + dr, c = q.c + dc;
    while (inB(r, c)) {
      const e = ents[k(r, c)];
      if (e) {
        if (CAPTURABLE[e]) out.push(k(r, c));
        break;
      }
      out.push(k(r, c));
      r += dr; c += dc;
    }
  }
  return out;
}

export function knightAttacks(ents: Ents): Set<string> {
  const s = new Set<string>();
  for (const key in ents) if (ents[key] === "beetle") {
    const p = unk(key);
    for (const [a, b] of KNIGHT) if (inB(p.r + a, p.c + b)) s.add(k(p.r + a, p.c + b));
  }
  return s;
}

export function guardAttacks(ents: Ents): Set<string> {
  const s = new Set<string>();
  for (const key in ents) {
    const t = ents[key];
    if (t !== "rook" && t !== "bishop") continue;
    const p = unk(key);
    for (const [dr, dc] of t === "rook" ? ROOK : BISHOP) {
      let r = p.r + dr, c = p.c + dc;
      while (inB(r, c)) {
        s.add(k(r, c));
        if (ents[k(r, c)]) break;
        r += dr; c += dc;
      }
    }
  }
  return s;
}

export type S = {
  level: number;
  world: World;
  ents: Ents;
  q: Pos;
  score: number;
  combo: number;
  lastCap: number;
  lives: number;
  time: number;
  moves: number;
  trail: Record<string, number>;
  msg: { text: string; id: number } | null;
  status: "playing" | "won" | "lost";
  impulse: number;
  hp: number;
  wave: number;
  queue: number;
  tickN: number;
  cells: string[];
  pause: number;
};

const rand = (n: number) => Math.floor(Math.random() * n);

function emptySpot(ents: Ents, avoid: Set<string>): string {
  for (let i = 0; i < 500; i++) {
    const key = k(rand(N), rand(N));
    if (!ents[key] && !avoid.has(key)) return key;
  }
  return k(0, 0);
}

export function initLevel(level: number): S {
  const L = getLevel(level);
  for (let attempt = 0; attempt < 200; attempt++) {
    const ents: Ents = {};
    const q = { r: rand(N), c: rand(N) };
    const avoid = new Set([k(q.r, q.c)]);
    const cells: string[] = [];
    const place = (kind: Kind, n = 0) => {
      for (let i = 0; i < n; i++) ents[emptySpot(ents, avoid)] = kind;
    };
    if (L.world === 0) {
      place("root", L.roots); place("pond", 2); place("dew", L.dew); place("pest", L.pests); place("beetle", L.beetles);
      if (knightAttacks(ents).has(k(q.r, q.c))) continue;
      if (queenMoves(q, ents).length < 3) continue;
    } else if (L.world === 1) {
      place("rook", L.rooks); place("bishop", L.bishops); place("gem", L.gems); place("root", 3);
      if (guardAttacks(ents).has(k(q.r, q.c))) continue;
      // every gem must be on a safe square-reachable world: require at least half of gems not attacked
      const att = guardAttacks(ents);
      const gems = Object.keys(ents).filter((x) => ents[x] === "gem");
      if (gems.filter((g) => !att.has(g)).length < Math.ceil(gems.length * 0.6)) continue;
    } else {
      q.r = 3; q.c = 3;
      const spots = [k(3, 4), k(4, 3), k(4, 4), k(3, 3), k(2, 2), k(5, 5)].slice(0, (L.cells ?? 2) + 1).filter((x) => x !== k(3, 3));
      cells.push(...spots.slice(0, L.cells));
      cells.forEach((c) => avoid.add(c));
      for (let i = 0; i < 3; i++) {
        const key = emptySpot(ents, avoid);
        const p = unk(key);
        if (p.r > 0 && p.r < 7 && p.c > 0 && p.c < 7) ents[key] = "root";
      }
    }
    return {
      level, world: L.world, ents, q, score: 0, combo: 0, lastCap: 0, lives: 3,
      time: L.time ?? 0, moves: 0, trail: {}, msg: { text: L.name, id: Date.now() },
      status: "playing", impulse: 0, hp: 5, wave: 1, queue: L.perWave ?? 0, tickN: 0, cells, pause: 0,
    };
  }
  return initLevel(level);
}

const say = (s: S, text: string) => ({ text, id: Date.now() + Math.random() });

function scoreCapture(s: S, kind: Kind, now: number): S {
  const combo = now - s.lastCap < 2500 ? Math.min(s.combo + 1, 8) : 1;
  const pts = (POINTS[kind] ?? 0) * combo;
  return {
    ...s, combo, lastCap: now, score: s.score + pts,
    impulse: kind === "wasp" ? Math.min(100, s.impulse + 20) : s.impulse,
    msg: combo > 1 ? say(s, `COMBO x${combo}  +${pts}`) : say(s, `+${pts}`),
  };
}

export function doMove(s0: S, to: string, now: number): S {
  if (s0.status !== "playing") return s0;
  if (!queenMoves(s0.q, s0.ents).includes(to)) return s0;
  const L = getLevel(s0.level);
  const captured = s0.ents[to];
  const ents = { ...s0.ents };
  delete ents[to];
  const from = s0.q;
  const q = unk(to);
  let s: S = { ...s0, ents, q };
  if (captured) s = scoreCapture(s, captured, now);

  if (s.world === 0) {
    const trail = { ...s.trail };
    const dr = Math.sign(q.r - from.r), dc = Math.sign(q.c - from.c);
    let r = from.r, c = from.c;
    while (r !== q.r || c !== q.c) { trail[k(r, c)] = now; r += dr; c += dc; }
    s.trail = trail;
    if (knightAttacks(ents).has(to)) {
      s = { ...s, lives: s.lives - 1, combo: 0, msg: say(s, "¡Picada por un escarabajo! Casilla atacada en L") };
    }
    // beetles hop
    const next: Ents = {};
    for (const key in ents) if (ents[key] !== "beetle") next[key] = ents[key]!;
    for (const key in ents) if (ents[key] === "beetle") {
      const p = unk(key);
      const opts = KNIGHT.map(([a, b]) => ({ r: p.r + a, c: p.c + b }))
        .filter((o) => inB(o.r, o.c) && !next[k(o.r, o.c)] && !(o.r === q.r && o.c === q.c));
      const o = (Math.random() < 0.6 && opts[rand(opts.length)]) || p;
      next[next[k(o.r, o.c)] ? key : k(o.r, o.c)] = "beetle";
    }
    s.ents = next;
    const left = Object.values(next).filter((x) => x === "dew" || x === "pest").length;
    if (left === 0) s = { ...s, status: "won", score: s.score + s.time * 10 };
    else if (s.lives <= 0) s.status = "lost";
  } else if (s.world === 1) {
    s.moves = s0.moves + 1;
    if (guardAttacks(ents).has(to)) {
      return {
        ...s0, moves: s.moves, lives: s0.lives - 1, combo: 0,
        msg: say(s0, "¡Te han visto! Esa casilla está vigilada"),
        status: s0.lives - 1 <= 0 ? "lost" : s.moves >= (L.moves ?? 99) ? "lost" : "playing",
      };
    }
    const targets = queenMoves(q, ents).filter((x) => ents[x]);
    const bonuses: string[] = [];
    if (targets.length >= 2) { s.score += 150 * targets.length; bonuses.push(`¡AMENAZA x${targets.length}!`); }
    for (const [dr, dc] of DIRS) {
      let r = q.r + dr, c = q.c + dc, first: Kind | null = null;
      while (inB(r, c)) {
        const e = ents[k(r, c)];
        if (e) {
          if (!first) first = e;
          else { if ((first === "rook" || first === "bishop") && e === "gem") { s.score += 200; bonuses.push("¡CLAVADA!"); } break; }
        }
        r += dr; c += dc;
      }
    }
    if (bonuses.length) s.msg = say(s, bonuses.join("  "));
    const gems = Object.values(ents).filter((x) => x === "gem").length;
    if (gems === 0) s = { ...s, status: "won", score: s.score + ((L.moves ?? 0) - s.moves) * 100 };
    else if (s.moves >= (L.moves ?? 99)) s = { ...s, status: "lost", msg: say(s, "Sin movimientos") };
  }
  return s;
}

export function royalRay(s: S, now: number): S {
  if (s.world !== 2 || s.impulse < 100 || s.status !== "playing") return s;
  const ents = { ...s.ents };
  let n = 0;
  for (const [dr, dc] of DIRS) {
    let r = s.q.r + dr, c = s.q.c + dc;
    while (inB(r, c)) {
      const e = ents[k(r, c)];
      if (e === "root") break;
      if (e === "wasp") { delete ents[k(r, c)]; n++; }
      r += dr; c += dc;
    }
  }
  return { ...s, ents, impulse: 0, score: s.score + n * 150, lastCap: now, msg: say(s, `⚡ RAYO REAL x${n}  +${n * 150}`) };
}

export function hiveTick(s0: S): S {
  if (s0.status !== "playing" || s0.world !== 2) return s0;
  const L = getLevel(s0.level);
  let s: S = { ...s0, tickN: s0.tickN + 1 };
  if (s.pause > 0) {
    s.pause--;
    if (s.pause === 0) s.msg = say(s, `OLEADA ${s.wave}`);
    return s;
  }
  const ents = { ...s.ents };
  const qk = k(s.q.r, s.q.c);
  // move wasps
  for (const key of Object.keys(ents)) {
    if (ents[key] !== "wasp") continue;
    const p = unk(key);
    let best = p, bd = Infinity;
    for (const [dr, dc] of DIRS) {
      const r = p.r + dr, c = p.c + dc;
      if (!inB(r, c) || ents[k(r, c)]) continue;
      const d = Math.min(...s.cells.map((x) => { const t = unk(x); return Math.max(Math.abs(t.r - r), Math.abs(t.c - c)); })) + Math.random() * 0.5;
      if (d < bd) { bd = d; best = { r, c }; }
    }
    delete ents[key];
    const nk = k(best.r, best.c);
    if (s.cells.includes(nk)) { s.hp--; s.msg = say(s, "¡Un panal ha caído!"); continue; }
    if (nk === qk) { s.impulse = Math.max(0, s.impulse - 40); s.combo = 0; s.msg = say(s, "¡Picadura! Impulso perdido"); continue; }
    ents[nk] = "wasp";
  }
  // spawn
  if (s.queue > 0 && s.tickN % 2 === 0) {
    for (let i = 0; i < 20; i++) {
      const edge = rand(4), t = rand(N);
      const [r, c] = edge === 0 ? [0, t] : edge === 1 ? [7, t] : edge === 2 ? [t, 0] : [t, 7];
      const key = k(r, c);
      if (!ents[key] && key !== qk) { ents[key] = "wasp"; s.queue--; break; }
    }
  }
  s.ents = ents;
  if (s.hp <= 0) return { ...s, status: "lost" };
  const wasps = Object.values(ents).filter((x) => x === "wasp").length;
  if (s.queue === 0 && wasps === 0) {
    if (s.wave >= (L.waves ?? 1)) return { ...s, status: "won", score: s.score + s.hp * 300 };
    s.wave++;
    s.queue = (L.perWave ?? 4) + s.wave;
    s.pause = 3;
    s.msg = say(s, "¡Oleada superada!");
  }
  return s;
}
