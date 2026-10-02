import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { LEVELS, getLevel } from "./engine";

const TIERS = ["Bronce", "Bronce+", "Plata", "Plata+", "Oro", "Oro+", "Diamante", "Diamante+", "Real"];

function hash(str: string) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
  return (h >>> 0).toString(36).toUpperCase();
}

/** Payload read by the chess club manager app: upgrade for the "dama" piece. */
export function rewardPayload(level: number) {
  const gain = level + 1;
  const code = `DR-L${level + 1}-${hash(`DAMARUSH|dama|${level + 1}|${gain}`)}`;
  return {
    app: "dama-rush",
    v: 1,
    type: "upgrade",
    piece: "dama",
    level: level + 1,
    tier: TIERS[level] ?? "Real",
    gain,
    code,
  };
}

export function QrReward({ level, compact }: { level: number; compact?: boolean }) {
  const p = rewardPayload(level);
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
      <p className="font-display text-xs tracking-widest text-accent">MEJORA DAMA · {p.tier.toUpperCase()}</p>
      <p className="text-sm">+{p.gain} en Dama · Nivel {p.level}: {getLevel(level).name}</p>
      {src && <img src={src} alt={`QR mejora de Dama nivel ${p.level}`} className={`${compact ? "h-28 w-28" : "h-40 w-40"} rounded-md bg-foreground p-1`} />}
      <p className="font-mono text-xs text-muted-foreground">{p.code}</p>
      <div className="flex gap-2">
        <button onClick={copy} className="rounded-full border border-border px-3 py-1 text-xs hover:bg-muted">
          {copied ? "¡Copiado!" : "Copiar código"}
        </button>
        <a href={src} download={`mejora-dama-nivel-${p.level}.png`} className="rounded-full bg-primary px-3 py-1 text-xs text-primary-foreground">
          Descargar QR
        </a>
      </div>
    </div>
  );
}

export const TOTAL_REWARDS = LEVELS.length;
