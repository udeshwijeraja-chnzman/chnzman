CHNZMAN PRODUCTIONS — WEBSITE UPDATE

Included:
- index.html — redesigned homepage
- videos.html — redesigned portfolio page
- style.css — liquid-glass visual system, responsive layout and animations
- fonts/ArchitypeBill.otf — your uploaded font, used only for the large “chnzman productions” hero headline
- admin/index.html — your original admin page

FONT STYLING
- Architype Bill is used only for the main “chnzman productions” hero headline.
- Navigation, section headings, buttons, descriptions and all other text use a clean professional system font stack.

DEPLOY TO GITHUB PAGES
1. Download and unzip this package.
2. Upload/replace index.html, videos.html and style.css in the same folder as your existing app.js and videos.json.
3. Upload the fonts folder so the path is: fonts/ArchitypeBill.otf
4. Keep your existing app.js, videos.json and any other data/assets. They were not included in the upload and are intentionally not replaced.
5. Keep admin/index.html in the admin folder if you use the admin panel.
6. Commit the changes and wait for GitHub Pages to deploy.

HOW TO ADD VIDEO LINKS
The admin page is intended to add videos to the portfolio:
1. Open your deployed site’s admin page (usually https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/admin/).
2. In “GitHub connection”, enter your GitHub username, repository name, branch (usually main), and a fine-grained GitHub token with Contents: Read and write permission for that repository.
3. Select “Connect and load”.
4. In “Add a video”, enter a title and optionally choose/type a category.
5. Paste a Google Drive share link in the “Google Drive share link” field. The link should look like:
   https://drive.google.com/file/d/FILE_ID/view?usp=sharing
6. In Google Drive, set the video’s General access to “Anyone with the link” and Viewer, otherwise visitors may not be able to watch it.
7. Click “Add video”, then “Publish changes”.
8. After GitHub Pages updates, the video should appear in the portfolio and latest-work section.

IMPORTANT VIDEO NOTES
- Do not paste a normal YouTube watch URL into the Google Drive link field; this admin tool expects a Google Drive file link.
- The admin panel stores the GitHub access token in that browser’s localStorage. Use a fine-grained token limited to this repository, do not share it, and revoke it if it is exposed.
- The original app.js was not included in the supplied files. Keep your existing app.js because it contains the video rendering and Drive-link handling used by the site.
- If you prefer YouTube/Vimeo links instead of Google Drive, the admin/app.js code needs to be updated to support those providers.

FONT LICENCE
Confirm your font licence permits web embedding.


LOGO AND FAVICON
- The supplied Chnzman logo is stored at assets/chnzman-logo.webp.
- The same artwork is used in the navigation on the homepage, portfolio, and admin page.
- favicon.ico and favicon.png are linked on all pages.
- Keep the assets folder and favicon files when uploading to GitHub Pages.
