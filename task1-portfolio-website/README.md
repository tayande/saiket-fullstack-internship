# Task 1: Static Portfolio Website

**Saiket Systems – Full Stack Development Internship**
**Intern:** Terngu David Ayande

A responsive, themed personal portfolio website built with HTML, CSS, Bootstrap and vanilla JavaScript. It introduces me as a developer, shows my skills and projects, and includes a contact form with JavaScript validation.

## Features

- **Homepage (hero section)** with my photo, name, title and call-to-action buttons
- **About** and **Skills** sections
- **Projects section** with responsive cards linking to my work
- **Contact form with JavaScript validation**
  - Name: at least 2 characters
  - Email: must be a valid email format (checked with a regular expression)
  - Subject: at least 3 characters
  - Message: at least 10 characters
  - Shows an error under each invalid field and a success message when everything is correct
- **Light and dark theme toggle**, with the choice remembered using `localStorage`
- **Fully responsive**: the navbar collapses into a hamburger menu, and project cards show 1 per row on phones, 2 on tablets and 4 on laptops
- Smooth scrolling, hover effects and a footer year that updates automatically

## Technologies Used

| Technology | Purpose |
|------------|---------|
| HTML5 | Page structure with semantic tags |
| CSS3 | Custom theme using CSS variables, dark mode, animations |
| Bootstrap 5.3 | Grid layout, navbar, cards, form styling |
| Bootstrap Icons | Social and interface icons |
| JavaScript | Form validation, theme toggle, mobile menu behaviour |

## Project Structure

```
task1-portfolio-website/
├── index.html      # Page content and structure
├── style.css       # Theme colours, dark mode and custom styles
├── script.js       # Form validation, theme toggle, footer year
├── images/         # Profile photo and project screenshots
├── screenshots/    # Screenshots of the finished website
└── README.md
```

## How to Run

No installation is needed.

1. Download or clone this repository.
2. Open the `task1-portfolio-website` folder.
3. Double-click `index.html` to open it in your browser.

An internet connection is needed to load Bootstrap, Bootstrap Icons and the Poppins font.

## Screenshots

### Desktop (light mode)
![Desktop light mode](screenshots/desktop-light.png)

### Desktop (dark mode)
![Desktop dark mode](screenshots/desktop-dark.png)

### Mobile view
![Mobile view](screenshots/mobile.png)

### Form validation errors
![Form errors](screenshots/form-errors.png)

### Form success message
![Form success](screenshots/form-success.png)