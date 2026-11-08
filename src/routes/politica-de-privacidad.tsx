import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/politica-de-privacidad")({
  head: () => ({
    meta: [
      { title: "Política de privacidad — Dama Rush" },
      { name: "description", content: "Cómo trata Dama Rush tus datos: sin cuentas, sin anuncios y con el progreso guardado solo en tu dispositivo." },
      { property: "og:title", content: "Política de privacidad — Dama Rush" },
      { property: "og:description", content: "Dama Rush no recoge datos personales. Tu progreso se guarda solo en tu dispositivo." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Privacy,
});

const EMAIL = "juanrafael@lacoladacrespins.es";

function Privacy() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-12 text-foreground">
      <Link to="/" className="text-sm text-muted-foreground hover:text-foreground">← Volver al juego</Link>
      <h1 className="font-display mt-4 text-4xl text-primary">Política de privacidad</h1>
      <p className="mt-2 text-sm text-muted-foreground">Última actualización: 19 de octubre de 2026</p>
      <div className="mt-8 space-y-6 leading-relaxed">
        <section>
          <h2 className="font-display text-xl text-accent">Responsable</h2>
          <p>Dama Rush. Contacto: <a className="text-primary underline" href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
        </section>
        <section>
          <h2 className="font-display text-xl text-accent">Datos que recogemos</h2>
          <p>Ninguno. Dama Rush no pide registro, no usa anuncios, no incluye rastreadores ni cookies de terceros y no envía tus datos a ningún servidor.</p>
        </section>
        <section>
          <h2 className="font-display text-xl text-accent">Almacenamiento en tu dispositivo</h2>
          <p>Tu progreso (niveles desbloqueados y mejores puntuaciones) se guarda solo en el almacenamiento local de tu navegador o dispositivo. Para que el juego funcione sin conexión, sus archivos se guardan en la caché del dispositivo. Puedes borrarlo todo eliminando los datos de la app.</p>
        </section>
        <section>
          <h2 className="font-display text-xl text-accent">Códigos QR de recompensa</h2>
          <p>Los QR se generan en tu dispositivo y solo contienen el identificador de la mejora y su fuerza. No incluyen datos personales. Tú decides si los copias o los subes a otra app.</p>
        </section>
        <section>
          <h2 className="font-display text-xl text-accent">Servicios externos</h2>
          <p>Las tipografías se cargan desde Google Fonts, que puede registrar la dirección IP de la petición según su propia política de privacidad.</p>
        </section>
        <section>
          <h2 className="font-display text-xl text-accent">Menores</h2>
          <p>El juego es apto para todas las edades y no recoge información de menores.</p>
        </section>
        <section>
          <h2 className="font-display text-xl text-accent">Cambios y contacto</h2>
          <p>Si esta política cambia, se publicará en esta misma página. Para cualquier duda escribe a <a className="text-primary underline" href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
        </section>
      </div>
    </main>
  );
}
