# Spiritual Practices

A manual of daily worship as a small web book: daily mantras with a japa counter, stotras in a reading mode made for chanting, the order of puja as a step-by-step guide, and search across every verse. It installs to a phone's home screen and works with no connection.

## How it is put together

- **Astro + TypeScript**, no UI framework. The only runtime dependencies are Astro and three self-hosted font packages (Montserrat, Noto Serif Gujarati, Tiro Devanagari Sanskrit).
- **The look is documented in `DESIGN_NOTES.md`** and on the site's own **Heritage** page (Reference C): which Gujarati craft, building or custom each motif comes from, what job it does, and the source it was checked against. The page's text lives in `src/lib/heritage.ts`; the styles live in one stylesheet, `src/styles/book.css`.
- **The book is laid out like a ruled ledger**: six numbered steps of puja (Gujarati numerals ૧–૬), chapters numbered step.chapter (3.3), reference pages lettered A–C, numbers in a left gutter, and an outline of the whole book beside the page on wide screens.
- **The woven borders are generated**, not drawn by hand: `node scripts/make-patola.mjs` rewrites `src/styles/patola.css`.
- **`source/Spiritual_Practices.md` is the book.** `src/lib/content.ts` parses it at build time. Nothing is retyped or stored a second time.
- **`npm run build`** builds the site, writes the offline cache list (`scripts/build-sw.mjs`), then runs `scripts/verify-text.mjs`, which compares every built page word for word with the source and fails the build on any difference.
- **The Consultation section is encrypted** (AES-GCM, key derived with PBKDF2-SHA256). Its plain text lives only in `private/`, which Git ignores. Only `src/data/consultation.enc.json` is committed. It is decrypted in the browser with the passphrase.
- The site sends `noindex` and collects nothing. Japa tallies, reading position and theme stay in the browser.

## Commands (PowerShell)

```powershell
npm install
npm run dev        # http://localhost:4321/Hetansh_Pandya_Spiritual_Practices/
npm run build      # build + offline cache + text check
npm run preview    # serve the built site
```

## Changing things

**Add or correct a text.** Edit `source/Spiritual_Practices.md` and push. A section that has a heading in `TEXTS` (in `src/lib/content.ts`) but no text shows as "Text to be added". To fill one of those, add its heading line to the source exactly as the `title` is spelled, put the text under it with a blank line between verses, and set `marker` (and `unit`) on its entry in `TEXTS`.

**Change the Consultation or its passphrase.** Put the section in `private/consultation.md`, then:

```powershell
npm run encrypt    # asks for the passphrase, rewrites src/data/consultation.enc.json
git add src/data/consultation.enc.json; git commit -m "Update consultation"; git push
```

Devices that had it open will ask for the new passphrase once.

**Rename the repository.** Change `base` (and `site`) in `astro.config.mjs`.

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`, which builds, checks the text and publishes `dist/` to GitHub Pages. In the repository settings, Pages → Source must be **GitHub Actions**.

See `SOURCE_NOTES.md` for things noticed in the source that were deliberately left as written.
