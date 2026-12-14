<div align="center">

<img src="screenshots/en/home.jpg" alt="Apple TV HTML Template" width="100%">

# Apple TV — HTML Template

A responsive interface template for an Apple TV–style movie and series platform, written in plain HTML, CSS and JavaScript.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Template](https://img.shields.io/badge/type-HTML%20template-111111?style=flat-square)
![No dependencies](https://img.shields.io/badge/dependencies-none-111111?style=flat-square)

**[Live preview](https://canmedet.github.io/appletv-clone/)**

[Türkçe](README.md) · **English**

</div>

---

> [!IMPORTANT]
> **This is an interface template, not an application.**
> It includes no backend, database, user accounts, payment processing or real video streaming. All content is sample data, and interactions are simulated in the browser only to demonstrate the UI. It is intended as a starting point for your own project.

## About

This template provides the interface of a movie and TV streaming platform as responsive static pages for desktop and mobile.

What's included:

- **22 static HTML pages** covering the screens a streaming platform typically needs
- A shared stylesheet and reusable UI components
- Dark and light themes
- Two languages: English (default) and Turkish — language switch in the account menu / footer, or the `?lang=tr` parameter
- Layouts for desktop, tablet and mobile
- Sample data and JavaScript interactions that show how the interface is meant to behave

What's not included:

- Server, API or database
- Real sign-up, sign-in or authentication
- Real payments or subscriptions
- Video playback and downloads (the player and download screens are UI only)

## Screenshots

| Title details | Catalog |
|:---:|:---:|
| ![Details](screenshots/en/title.jpg) | ![Catalog](screenshots/en/catalog.jpg) |
| **Player UI** | **Library** |
| ![Player](screenshots/en/player.jpg) | ![Library](screenshots/en/library.jpg) |
| **Account settings** | **Sign in** |
| ![Account](screenshots/en/account.jpg) | ![Sign in](screenshots/en/signin.jpg) |

<div align="center">
<img src="screenshots/en/mobile.jpg" alt="Mobile view" width="720">
</div>

## Pages

| Page | File | Contents |
|---|---|---|
| Home | `index.html` | Featured hero, content rows, genre cards |
| Landing | `landing.html` | Product landing page, FAQ, plan call-to-action |
| Catalog | `catalog.html` | Search field, filter panel, results grid |
| Genres | `genres.html`, `genre.html` | Genre list and genre detail |
| Movie / series details | `title.html` | Episodes, trailers, reviews, cast |
| Person | `person.html` | Biography, filmography |
| Player | `player.html` | Video player interface and settings panels |
| Library | `library.html` | Recently watched, favorites, downloads |
| Playlist | `playlist.html` | Playlist detail, multi-select |
| Account | `account.html` | Profile, settings, subscription, billing, devices, support |
| Profiles | `profiles.html`, `profile-edit.html` | Profile picker and editor |
| Preferences | `preferences.html` | Content preference selection |
| Plans and checkout | `plans.html`, `checkout.html` | Pricing cards, payment form |
| Authentication | `signin.html`, `signup.html`, `verify.html`, `forgot.html`, `newpass.html` | Form screens |
| Error page | `404.html` | Page not found |

## UI components

Components used across the pages are defined in `css/style.css` and `js/ui.js`:

- Header, mobile tab bar and footer
- Hero slider, horizontal content rows, poster and wide cards
- Segmented control, tabs, tags, filter chips
- Form fields, toggles, radio buttons and checkboxes, range slider
- Modal, side drawer and toast notifications
- Player controls, progress bar and settings panel

## Usage

No installation is required; `index.html` can be opened directly in a browser.

```bash
git clone https://github.com/canmedet/appletv-clone.git
cd appletv-clone
```

To run it on a local server:

```bash
python -m http.server 8080
```

Because all paths are relative, it can be published on GitHub Pages or any static host without extra configuration.

## Adapting it to your project

| What to change | Where |
|---|---|
| Sample movie and series data | `js/data.js` |
| Home page rows | `js/data.js` → `shelves` |
| Colors, theme and font | Variables at the top of `css/style.css` |
| Header, footer and shared components | `js/ui.js` |
| Translations | `js/lang-tr.js` (exact strings + pattern rules); add a `lang-xx.js` with the same structure for another language |
| Page-specific behavior | `js/pages/` |

To turn it into a real product, the sample data needs to be replaced with an API, the browser storage in `js/store.js` with a backend, and the simulated playback in the player with a `<video>` element or a video player library.

> User actions such as adding favorites, creating playlists or changing settings are stored in `localStorage` only. The sample data can be reset from **Account → Settings → Reset demo data**.

## Project structure

```
appletv-clone/
├── *.html                 Template pages
├── css/style.css          Design tokens, components, responsive rules
├── js/
│   ├── icons.js           SVG icon set
│   ├── data.js            Sample content data
│   ├── i18n.js            Lightweight translation layer (language switch)
│   ├── lang-tr.js         Turkish dictionary
│   ├── store.js           In-browser sample state (localStorage)
│   ├── ui.js              Shared components
│   └── pages/             Page-specific scripts
├── assets/img/            Sample images
└── screenshots/           README images
```

## Browser support

Latest versions of Chrome, Edge, Safari and Firefox; iOS Safari and Android Chrome on mobile.

## Disclaimer

This template is intended for educational and portfolio purposes. Apple, Apple TV and the Apple logo are trademarks of Apple Inc.; this project is not affiliated with or endorsed by Apple Inc. The posters, images and title names used as samples belong to their respective owners. If you use this template in your own project, replace these images and trademarks with your own content.
