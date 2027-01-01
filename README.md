# Vadym Zelenko — Portfolio

Personal website: about, skills, current work, selected projects and contacts.

Live: https://about-me-pi-five.vercel.app

## Pages

| Path | Content |
|---|---|
| `index.html` | Main page: introduction, work in progress, skills, contact |
| `projects.html` | Selected projects with links to live versions and source code |
| `chess-open.html` | Project page: Chess Open, a chess opening trainer |
| `resume-download/` | Printable résumé page |

## Stack

Static HTML, CSS and plain JavaScript with self-hosted Geist fonts. No build step: the site can be served by any static host.

| File | What it does |
|---|---|
| `assets/site.css` | Layout, type and the accent colour of every holiday theme |
| `assets/holidays.js` | Picks the theme by date, draws the small figure and the falling particles |
| `assets/site.js` | Mobile menu, live demo |
| `assets/projects/` | Project screenshots |

```bash
npx serve .
```

`chess-open.html` still uses Tailwind and GSAP from a CDN.

## Holiday themes

The theme follows the visitor's date: New Year, Valentine's Day, Women's Day, April Fools' Day, Easter, Programmer's Day, Halloween, and the current season in between.

Preview any of them with `?holiday=`: `newyear`, `valentine`, `womensday`, `aprilfools`, `easter`, `programmer`, `halloween`, `winter`, `spring`, `summer`, `autumn`.

To add one, put an object in `THEMES` (`assets/holidays.js`) and its `--season` colour in `assets/site.css`.

## License

The code is available under the [MIT](https://opensource.org/licenses/MIT) license. Texts, photos and personal information are © Vadym Zelenko.
