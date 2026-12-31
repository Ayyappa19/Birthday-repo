# Birthday surprise — integration preview
This project combines the **actual source templates** of:
- Shizu-ka / Birthday-Website (current V3, https://github.com/Shizu-ka/Birthday-Website)
- Munna-Scriptz / Happy-Birthday (https://github.com/Munna-Scriptz/Happy-Birthday)

See the two upstream READMEs (README.md and public/opening/readme.md). Both authors describe personalizing their projects; preserve their credits. The Shizu-ka package metadata lists WTFPL. Munna-Scriptz's README invites customization/building on top; it does not include a separate formal license file. Confirm rights to any third-party sample images before a public deployment.

## Preview
Download Integrated-Birthday-Preview.html and open in Chrome or Edge. It embeds local code and image assets. Original Google Fonts load from the Internet if accessible. There is no need to run npm to open the finished preview file.
 
## Run source
Open a terminal in this folder:
    npm ci
    npm run dev

For a production build:
    npm run build
The dist directory will contain the site. To create a new self-contained HTML preview:
    python make-preview.py Integrated-Birthday-Preview.html

## Flow
Shizu-ka dark room with plain-text pull cord -> original Munna cake animation composited on the original lit room (9.4 seconds; no separate background or confetti) -> Shizu-ka record scene -> original projector initially off -> explicit Turn on the projector control -> the real Munna homepage appears in the actual projection rectangle and zooms outward to full screen -> original Munna homepage, letters, notes and scrapbook -> a new secret voice ending linked from the scrapbook footer.

## Personalize
- public/opening/config.js: Shizu-ka name, photo(s), UI text, dates
- src/data/siteData.js: Munna's name, greeting, birthday, letters, notes, scrapbook
- public/voice/surprise.mp3: add your own authorized recording, then update voiceUrl in src/pages/SecretEnding.jsx. The preview intentionally uses an empty placeholder.
- Source demo content/photos are unpersonalized. Shizu-ka name is set to Munna's demo name so the preview is consistent.
- No music file is included. Shizu's existing music configuration and analytics ID have been disabled. Original procedural sound effects may still be heard on interactions.
- Original homepage and scrapbook navigation is retained (not forced into a new order). The final link is added at the footer.
- The original V3 projector title/beam is shown only after the power control is pressed, then the real Munna page expands from its measured projection bounds; original Shizu downstream cake/card/curtain aren't shown because the Munna experience replaces them.

Production build succeeded. Browser end-to-end verification could not be completed in this environment; please open the HTML in your own browser to verify the transitions.
