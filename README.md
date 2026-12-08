# Birthday ASCII Surprise

A universal multi-page birthday website with a client-side animated ASCII portrait.

## Pages
1. Welcome and personalization: birthday person's name, sender name and optional custom wish.
2. Birthday wishes: universal greeting and personal message.
3. Interactive letter: tap the envelope to open a birthday note.
4. ASCII portrait: select a photo and see the original animated ASCII portrait effect.
5. Celebration: cake, interactive candles and confetti.

The wording is relationship-neutral, so the same link can be shared with a friend, sibling, cousin or anyone celebrating a birthday.

## Run locally
Extract the ZIP and open `index.html` in a modern browser. VS Code Live Server is recommended. No build step or npm install is needed.

## Deploy to Vercel
1. Push the contents of this folder to a GitHub repository.
2. Import that repository in Vercel.
3. Choose **Other** as the framework preset.
4. Leave Build Command empty and set Output Directory to `.` if prompted.
5. Deploy.

## Photo privacy
- The selected image is read locally by the browser through a temporary object URL and processed with Canvas.
- There is no photo-upload API or remote image storage.
- The app does not write the image to localStorage, sessionStorage, cookies or IndexedDB.
- The original script revokes the temporary object URL on page close/navigation.
- Browser/OS temporary memory and cache behavior is controlled by the browser; absolute forensic erasure cannot be guaranteed.
- Personalized text and page state exist only in JavaScript memory for the current visit.

## Original portrait controls
Move pointer for eye tracking, spotlight and ripples. `C` calibrates eyes/chin, `D` toggles debug guides, `T` toggles theme, `S` saves current ASCII frame, and `R` replays the reveal.

Original ASCII portrait source is MIT licensed; see `LICENSE`.
