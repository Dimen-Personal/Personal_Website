# Zhehang Chen · Portfolio
Five standalone bilingual views of one engineering portfolio.
Run `python3 -m http.server 8080 --bind 127.0.0.1` here and open http://127.0.0.1:8080/.
Direct paths: /quantum/, /clarity/, /terminal/, /dimension/, /fusion/.
All paths also work under a repository subdirectory. No build or API keys required.

## Editing
- shared/app.js holds the English and Chinese copy, navigation and terminal commands.
- shared/art.js projects the chip geometry and draws the animations. Reduced motion uses a static frame.
- shared/style.css contains the responsive layouts.
- shared/Zhehang-Chen.pdf is a public résumé. Keep original personal documents outside this repository.
- For the download button, serve over HTTP instead of opening HTML via file://.
