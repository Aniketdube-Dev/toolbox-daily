# Toolbox Daily

A responsive Angular toolkit with useful browser-based utilities. Built to deploy as a static site on Cloudflare Pages.

## Included tools
- Word counter with character, sentence and reading-time stats
- JSON formatter and minifier
- Password generator with configurable character sets
- URL encoder and decoder
- Base64 converter
- UUID v4 generator
- Text case converter
- Color picker

## Run locally
```bash
npm install
npm start
```

## Production build
```bash
npm run build
```

Angular outputs the deployable site to `dist/toolbox-daily/browser`.

## Cloudflare Pages
- Framework preset: **Angular**
- Build command: `npm run build`
- Build output directory: `dist/toolbox-daily/browser`
- Production branch: `main`

All text transformations run in the browser. No user text is uploaded to a server.

## License
MIT