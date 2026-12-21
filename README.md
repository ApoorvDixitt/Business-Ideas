# Outskill Solo Index clone

Local copy of https://www.outskill.com/soloindex#/index

    npm start
    # open http://localhost:3001/soloindex#/index

- `public/` – the production client build (HTML, hashed JS/CSS chunks, images), unmodified except that
  `public/index.html` adds `localhost`/`127.0.0.1` to the page's existing staging-host list, which turns off
  GTM/LinkedIn/Clarity so local runs do not send analytics to Outskill's accounts.
- `server/` – zero-dependency Node server. Serves `public/` and implements `/api/soloindex/*`
  (`catalog`, `idea/:id`, `redeem`, `profile-import`) from `server/data/`, a snapshot of the 500 playbooks
  captured from an authenticated session. The bundle uses `localhost:3001/api/soloindex` automatically on localhost.
- `recovered-src/` – original (unminified) React source recovered from the bundles' source maps. Reference only;
  the build tooling/package.json of the original project are not recoverable from them.

Notes: fonts (Google Fonts, Typekit) still load from their CDNs, so the first load needs internet.
`profile-import` needs Outskill's backend, so it returns "unavailable" and the UI falls back to paste mode.
Set `PORT` to change the port (the bundle only targets the API on 3001, so keep 3001).

Privacy: the server sends a Content-Security-Policy with every response, so the browser blocks
outbound tracking while you use the clone. `connect-src 'self'` stops PostHog, Google Analytics,
DoubleClick, Taboola and every other beacon; `script-src 'self'` stops third-party scripts
(GTM, Clarity, LinkedIn). The only outbound requests left are content fetches the pages display
(fonts from Google/Typekit, images from Outskill's CloudFront CDN, videos from Gumlet). The
bundle files are untouched and byte-identical to the origin; enforcement happens in your browser.
