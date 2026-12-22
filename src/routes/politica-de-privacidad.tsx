import { createFileRoute, redirect } from "@tanstack/react-router";

const PRIVACY_URL = "https://shadow-codes-estudio.vercel.app/privacidad/dama-rush";

export const Route = createFileRoute("/politica-de-privacidad")({
  beforeLoad: () => {
    throw redirect({ href: PRIVACY_URL });
  },
});
