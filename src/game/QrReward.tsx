import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { LEVELS, getLevel } from "./engine";

const TIER_NAMES = ["", "Bronce", "Plata", "Oro", "Diamante", "Real"];
const GAIN = [0, 3, 6, 9, 12, 15];

function hash(str: string) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
  return (h >>> 0).toString(36).toUpperCase();
}

/** Fuerza 1-5 según nivel: 1-2→1, 3-4→2, 5-6→3, 7-8→4, 9→5 */
export function levelFuerza(level: number) {
  return Math.min(5, Math.floor(level / 2) + 1);
}

/** Payload nativo de Chess Club Manager (validador en su src/game/rewards.ts). */
export function rewardPayload(level: number) {
  const n = level + 1;
  const fuerza = levelFuerza(level);
  return {
    app: "interclubs26",
    id: `DR-DAMA-L${n}-${hash(`DAMARUSH|dama|${n}|${fuerza}`)}`,
    tipo: "dama",
    fuerza,
  };
}

export function QrReward({ level, compact }: { level: number; compact?: boolean }) {
  const p = rewardPayload(level);
  const n = level + 1;
  const text = JSON.stringify(p);
  const [src, setSrc] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    QRCode.toDataURL(text, { width: 320, margin: 2, errorCorrectionLevel: "M" }).then(setSrc);
  }, [text]);

  const copy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="flex flex-col items-center gap-2 rounded-xl border border-border bg-card p-3 text-center">
      <p className="font-display text-xs tracking-widest text-accent">
        MEJORA DAMA · FUERZA {p.fuerza} · {(TIER_NAMES[p.fuerza] ?? "Real").toUpperCase()}
      </p>
      <p className="text-sm">
        Hasta +{GAIN[p.fuerza]} en Dama · Nivel {n}: {getLevel(level).name}
      </p>
      {src && <img src={src} alt={`QR mejora de Dama nivel ${n}`} className={`${compact ? "h-28 w-28" : "h-40 w-40"} rounded-md bg-foreground p-1`} />}
      <p className="font-mono text-xs text-muted-foreground">{p.id}</p>
      <p className="text-[10px] text-muted-foreground">Escanéalo en Chess Club Manager (un solo uso)</p>
      <div className="flex gap-2">
        <button onClick={copy} className="rounded-full border border-border px-3 py-1 text-xs hover:bg-muted">
          {copied ? "¡Copiado!" : "Copiar código"}
        </button>
        <a href={src} download={`mejora-dama-nivel-${n}.png`} className="rounded-full bg-primary px-3 py-1 text-xs text-primary-foreground">
          Descargar QR
        </a>
      </div>
    </div>
  );
}

export const TOTAL_REWARDS = LEVELS.length;
