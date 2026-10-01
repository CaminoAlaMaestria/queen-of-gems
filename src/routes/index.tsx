import { createFileRoute } from "@tanstack/react-router";
import { Game } from "@/game/Game";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dama Rush — Arcade para aprender a mover la Dama" },
      { name: "description", content: "Minijuego arcade para dominar la dama de ajedrez: movimientos, capturas, dobles amenazas, clavadas y defensa por oleadas." },
      { property: "og:title", content: "Dama Rush — Arcade de la Dama de ajedrez" },
      { property: "og:description", content: "Tres reinos, combos y oleadas para aprender a jugar con la Dama." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Game,
});
