# Company website

Plain HTML, CSS and JavaScript. No build step: open `index.html` through any static server, for example `python3 -m http.server`.

| To change | Edit |
|---|---|
| Company name, WhatsApp number, email, LinkedIn | `company.js` |
| Projects and their pages | `projects.js` (screenshots go in `shots/`) |
| The demos visitors can try | `demos.js` |
| Services, process and other home page text | `index.html` |
| Colours, type and layout | `style.css` |
| Browser icon | `logos/mark.svg`, and `logos/icon-180.png` for iPhone home screens |
| Logo in the header | `logos/logo-white.svg` (use `logos/logo-navy.svg` on light backgrounds) |

## Languages

The site is in English and Arabic. `lang.js` picks the language: `?lang=ar` or `?lang=en` in the address, then the visitor's last choice, then their browser. Arabic text sits next to the English:

- `index.html` and `project.html`: `data-ar="..."` on the same element
- `projects.js`: the `ar` block of each project
- `demos.js`: `DEMO_AR`, plus `t("English", "Arabic")` in the code

## Movement

`motion.js` drives all animation. Libraries are copied into `vendor/`, so nothing loads from another site: [GSAP](https://gsap.com) with ScrollTrigger and SplitText (free under its [standard license](https://gsap.com/standard-license)) and [Lenis](https://github.com/darkroomengineering/lenis) (MIT). Visitors who ask for less motion get a still page.
