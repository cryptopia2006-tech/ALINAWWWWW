# For Alina

A personal romantic website — a little world made for Alina by Hassan.

## Password

**0807** (Alina’s birthday: 8 July)

This is a soft romantic gate only. The password is client-side and visible in the source; it is not real security.

## Deploy on GitHub Pages

1. Create a new repository (or use an existing one).
2. Upload these four files to the root of the repository:
   - `index.html`
   - `style.css`
   - `script.js`
   - `README.md`
3. In the repository **Settings → Pages**:
   - Source: **Deploy from a branch**
   - Branch: `main` (or `master`)
   - Folder: `/ (root)`
4. Save. After a minute or two your site will be live at:
   `https://<your-username>.github.io/<repo-name>/`

## Local preview

Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
# or
python -m http.server 8000
```

## Chapters

1. Welcome
2. The Day a Beautiful Soul Was Born
3. A Letter From Hassan
4. Our Little World
5. My Little Bodyguard
6. Teddy Bear
7. Five Roses
8. Music Collection
9. Final Love Letter

## Tech

- Pure HTML, CSS, and JavaScript
- No build step required
- Responsive (mobile-first)
- Respects `prefers-reduced-motion`
- Spotify embeds (user must press play — no autoplay)

## Notes

- All personal messages are kept exactly as provided.
- The five roses are custom SVG illustrations representing the letters of **ALINA**.
- Navigation works via on-page buttons, the home icon, the chapter dots, and keyboard arrows.
