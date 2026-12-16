# Task 2: Responsive E-commerce Landing Page — Prime Wears

**Saiket Systems — Full Stack Development Internship**
**Intern:** Terngu David Ayande

Prime Wears is a responsive fashion-store landing page built with HTML, CSS, Bootstrap 5 and vanilla JavaScript. It uses a calm, editorial style and clothing photography featuring people wearing the outfits.

## Features

- Responsive navigation with a compact mobile menu
- Editorial hero, eight featured products, store story, shopping benefits, customer reviews and newsletter form
- Product category filters for men, women and accessories
- Add-to-bag counter saved in `localStorage` with a Bootstrap toast confirmation
- Light and dark themes, remembered between visits
- Newsletter email validation with clear feedback; sign-up is a front-end demo and does not send or store email addresses
- Responsive product cards: two columns on phones and four on wider screens

## Technologies

| Technology | Purpose |
|---|---|
| HTML5 | Semantic page structure |
| CSS3 | Layout, responsive styling and theme colors |
| Bootstrap 5.3 | Responsive grid, navigation and toast |
| Bootstrap Icons | Interface icons |
| Vanilla JavaScript | Cart counter, filters, theme toggle and form validation |

## Project files

```
task2-responsive-landing-page/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Run locally

Open `index.html` in a browser, or use VS Code Live Server. An internet connection is needed for Bootstrap, Bootstrap Icons, Google Fonts and the remotely hosted Unsplash photographs. The images do not need to be downloaded into the project.

The landing page is a front-end demonstration. The newsletter form validates the email but is not connected to a mailing service, and the cart counter does not process orders.
