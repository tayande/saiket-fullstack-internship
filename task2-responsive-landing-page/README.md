# Task 2: Responsive E-commerce Landing Page – Prime Wears

**Saiket Systems – Full Stack Development Internship**
**Intern:** Terngu David Ayande

A responsive landing page for **Prime Wears**, a fashion store selling clothing and accessories for men and women across Nigeria. It is built with HTML, CSS and Bootstrap, and made interactive with vanilla JavaScript (no libraries).

## Features

- **Navbar** with a shopping-bag icon and live cart count, a light/dark theme toggle and a hamburger menu on small screens
- **Hero banner** with a seasonal offer and a "Shop Now" call to action
- **Featured products grid** (8 items) with prices, sale badges, crossed-out old prices and hover zoom
- **Add to Cart**: each click increases the cart count, saves it with `localStorage` and shows a pop-up toast with the product name and price
- **Category filter** (All, Men, Women, Accessories) that shows and hides products
- **Why Shop With Us** section with trust signals (free delivery, secure payment, easy returns, support)
- **Customer reviews** with star ratings
- **Newsletter sign-up** with JavaScript email validation, error and success messages
- **Light/dark mode** remembered between visits
- **Fully responsive**: 1 product per row on small phones, 2 on large phones and tablets, 4 on laptops

## Technologies Used

| Technology | Purpose |
|------------|---------|
| HTML5 | Page structure with semantic tags |
| CSS3 | Theme variables, dark mode, positioning, hover effects |
| Bootstrap 5.3 | Grid layout, navbar, badges, input group, toast |
| Bootstrap Icons | Cart, theme, benefit, star and social icons |
| JavaScript | Cart counter, toast, category filter, newsletter validation, theme toggle |

## Project Structure

```
task2-responsive-landing-page/
├── index.html      # Page content and structure
├── style.css       # Black, white and gold theme, dark mode, layout
├── script.js       # Cart, filter, newsletter validation, theme toggle
├── images/         # Hero banner and product photos
├── screenshots/    # Screenshots of the finished page
└── README.md
```

## How to Run

No installation is needed.

1. Download or clone this repository.
2. Open the `task2-responsive-landing-page` folder.
3. Open `index.html` in your browser (or right-click it in VS Code and choose **Open with Live Server**).

An internet connection is needed to load Bootstrap, Bootstrap Icons and the Montserrat font.

## Screenshots

### Desktop (light mode)
![Desktop light mode](screenshots/desktop-light.png)

### Desktop (dark mode)
![Desktop dark mode](screenshots/desktop-dark.png)

### Mobile view
![Mobile view](screenshots/mobile.png)

### Products and cart toast
![Products and add to cart](screenshots/products-cart.png)

### Newsletter validation
![Newsletter validation](screenshots/newsletter.png)
