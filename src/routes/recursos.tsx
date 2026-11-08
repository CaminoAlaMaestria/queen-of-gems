import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/recursos")({
  head: () => ({
    meta: [
      { title: "Recursos de tienda — Dama Rush" },
      { name: "description", content: "Banner, capturas, iconos y descripciones de Dama Rush listos para descargar y publicar." },
      { property: "og:title", content: "Recursos de tienda — Dama Rush" },
      { property: "og:description", content: "Descarga el banner, las capturas y los textos de Dama Rush." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Resources,
});

const PRIVACY_URL = "https://queen-of-gems.lovable.app/politica-de-privacidad";

const SHORT = "Domina la Dama de ajedrez en un adictivo arcade de laberintos y recompensas QR.";

const LONG = `¡Conviértete en el soberano del tablero con Dama Rush!

Dama Rush es un arcade trepidante que te enseña a dominar la pieza más poderosa del ajedrez: la Dama. Aprenderás de forma intuitiva su movimiento ilimitado en filas, columnas y diagonales, cómo capturar, y tácticas reales como la doble amenaza, la clavada y el control del tablero a distancia.

TRES MUNDOS, NUEVE NIVELES

1. El Laberinto Botánico (Reina de las Espinas)
Deslízate por un jardín zen dejando una estela de flores. Captura gotas de rocío y plagas en combo, evita las raíces y anticipa el salto en L de los escarabajos antes de que se acabe el tiempo.

2. El Golpe al Museo
Una infiltración nocturna sobre baldosas reflectantes. Con movimientos limitados, roba las joyas atacando dos objetivos a la vez, aprovecha las clavadas y nunca te pongas a tiro de los guardias torre y alfil.

3. Asedio en la Colmena
Defensa por oleadas frenéticas. Protege los panales de las avispas alternando ataque a distancia y repliegue. Carga el Impulso Real y desata el Rayo Real en las ocho direcciones en el momento justo.

CARACTERÍSTICAS
• Aprendizaje real: visión del tablero, geometría de la Dama y cálculo táctico mientras juegas.
• Combos y puntuación: encadena capturas rápidas para multiplicar tus puntos y batir tus récords.
• Recompensas QR: cada nivel superado genera un QR con una mejora de Dama para Chess Club Manager, que puedes copiar o descargar.
• Funciona sin conexión: juega donde quieras, sin internet.
• Controles táctiles, teclado y ratón.
• Privacidad total: sin registro, sin anuncios y sin rastreadores. Tu progreso se guarda solo en tu dispositivo.

¿Tienes lo que hace falta para superar los nueve niveles y reclamar la corona? Descarga Dama Rush y demuestra tu dominio de la Dama.`;

const FILES = [
  { label: "Gráfico de funciones 1024×500", src: "/downloads/grafico-funciones-1024x500.png", name: "dama-rush-grafico-1024x500.png" },
  { label: "Captura de teléfono 1 (9:16)", src: "/screenshots/phone-1.png", name: "dama-rush-captura-1.png" },
  { label: "Captura de teléfono 2 (9:16)", src: "/screenshots/phone-2.png", name: "dama-rush-captura-2.png" },
  { label: "Icono Dama 512×512", src: "/icons/icon-512.png", name: "dama-rush-icono-512.png" },
  { label: "Icono del peón 512×512", src: "/downloads/peon-512.png", name: "peon-512.png" },
];

function CopyBox({ title, text }: { title: string; text: string }) {
  const [ok, setOk] = useState(false);
  return (
    <section className="rounded-2xl border border-border bg-card p-5">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="font-display text-lg text-accent">{title} <span className="text-xs text-muted-foreground">({text.length} caracteres)</span></h2>
        <button
          onClick={async () => { await navigator.clipboard.writeText(text); setOk(true); setTimeout(() => setOk(false), 1500); }}
          className="rounded-full bg-primary px-4 py-1 text-sm text-primary-foreground"
        >{ok ? "¡Copiado!" : "Copiar"}</button>
      </div>
      <pre className="max-h-72 overflow-auto whitespace-pre-wrap text-sm text-muted-foreground">{text}</pre>
    </section>
  );
}

function Resources() {
  return (
    <main className="mx-auto max-w-4xl space-y-8 px-6 py-12">
      <Link to="/" className="text-sm text-muted-foreground hover:text-foreground">← Volver al juego</Link>
      <h1 className="font-display text-4xl text-primary">Recursos de tienda</h1>
      <CopyBox title="URL de la política de privacidad" text={PRIVACY_URL} />
      <CopyBox title="Descripción breve" text={SHORT} />
      <CopyBox title="Descripción larga" text={LONG} />
      <div className="grid gap-5 sm:grid-cols-2">
        {FILES.map((f) => (
          <figure key={f.src} className="rounded-2xl border border-border bg-card p-4">
            <img src={f.src} alt={f.label} className="mx-auto max-h-80 rounded-lg object-contain" />
            <figcaption className="mt-3 flex items-center justify-between gap-2 text-sm">
              <span>{f.label}</span>
              <a href={f.src} download={f.name} className="rounded-full bg-primary px-4 py-1 text-primary-foreground">Descargar</a>
            </figcaption>
          </figure>
        ))}
      </div>
    </main>
  );
}
