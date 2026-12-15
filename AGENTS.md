<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->
- Level rewards are QR codes encoding a JSON payload (app "dama-rush", piece "dama", gain, code) built in src/game/QrReward.tsx; keep the payload format stable because the Chess Club Manager app reads it.
- Offline mode uses vite-plugin-pwa (generateSW, /sw.js) registered only via src/lib/register-sw.ts, which refuses dev/preview hosts; manifest is hand-written in public/manifest.webmanifest — keeps previews free of stale caches.
- Serve Android Digital Asset Links as static JSON at public/.well-known/assetlinks.json; retain the package and certificate fingerprints supplied from Play Console so Android can verify the website association.
