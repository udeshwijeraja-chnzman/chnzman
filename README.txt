CHNZMAN PRODUCTIONS — WEBSITE UPDATE

Included:
- index.html — redesigned homepage
- videos.html — redesigned portfolio page
- style.css — liquid-glass visual system, responsive layout and animations
- fonts/ArchitypeBill.otf — your uploaded font, loaded locally
- admin/index.html — your original admin page

DEPLOY TO GITHUB PAGES
1. Download and unzip this package.
2. Upload/replace index.html, videos.html and style.css in the same folder as your existing app.js and videos.json.
3. Upload the fonts folder so the path is: fonts/ArchitypeBill.otf
4. Keep your existing app.js, videos.json and any other data/assets. They were not included in the upload and are intentionally not replaced.
5. Keep admin/index.html in the admin folder if you use the admin panel.
6. Commit the changes and wait for GitHub Pages to deploy.

FONT
The site loads your supplied OTF directly with @font-face. For best performance you can later convert it to WOFF2, but it is not required for this version.

NOTES
- Existing video-loading hooks and element IDs (#latest, #grid, #filters) are preserved.
- The admin file is included unchanged.
- Confirm your font licence allows web embedding.
