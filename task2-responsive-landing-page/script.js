/* =========================================================
   1. FOOTER YEAR
   ========================================================= */
document.getElementById("year").textContent = new Date().getFullYear();


/* =========================================================
   2. LIGHT / DARK THEME TOGGLE (remembered with localStorage)
   ========================================================= */
const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle.querySelector("i");

function applyTheme(theme) {
    if (theme === "dark") {
        document.body.classList.add("dark-mode");
        themeIcon.className = "bi bi-sun-fill";
    } else {
        document.body.classList.remove("dark-mode");
        themeIcon.className = "bi bi-moon-fill";
    }
}

// Use the saved theme, or "light" the first time
applyTheme(localStorage.getItem("primeTheme") || "light");

themeToggle.addEventListener("click", function () {
    const isDark = document.body.classList.contains("dark-mode");
    const newTheme = isDark ? "light" : "dark";
    applyTheme(newTheme);
    localStorage.setItem("primeTheme", newTheme);
});


/* =========================================================
   3. CLOSE THE MOBILE MENU AFTER CLICKING A LINK
   ========================================================= */
const mainMenu = document.getElementById("mainMenu");
const navLinks = document.querySelectorAll("#mainMenu .nav-link");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        if (mainMenu.classList.contains("show")) {
            bootstrap.Collapse.getOrCreateInstance(mainMenu, { toggle: false }).hide();
        }
    });
});


/* =========================================================
   4. CART COUNTER + "ADDED TO CART" TOAST
   ========================================================= */
const cartBadge = document.getElementById("cartCount");
const addButtons = document.querySelectorAll(".add-to-cart");
const cartToast = document.getElementById("cartToast");
const toastMessage = document.getElementById("toastMessage");

// STATE: how many items are in the cart (loaded from localStorage, 0 if nothing saved)
let cartCount = Number(localStorage.getItem("primeCartCount")) || 0;
cartBadge.textContent = cartCount;

addButtons.forEach(function (button) {
    button.addEventListener("click", function (event) {
        const clicked = event.currentTarget;               // the exact button clicked
        const name = clicked.dataset.name;                  // from data-name
        const price = Number(clicked.dataset.price);        // from data-price, text -> number

        // 1. Change the state
        cartCount = cartCount + 1;

        // 2. Show the new state on the page and save it
        cartBadge.textContent = cartCount;
        localStorage.setItem("primeCartCount", cartCount);

        // 3. Tell the user with a toast, e.g. "Silk Blouse (₦16,000) added to your cart."
        toastMessage.textContent = `${name} (₦${price.toLocaleString("en-NG")}) added to your cart.`;
        bootstrap.Toast.getOrCreateInstance(cartToast).show();
    });
});


/* =========================================================
   5. CATEGORY FILTER (toggle which products are shown)
   ========================================================= */
const filterButtons = document.querySelectorAll(".filter-btn");
const products = document.querySelectorAll(".product-item");

function filterProducts(category) {
    products.forEach(function (product) {
        if (category === "all" || product.dataset.category === category) {
            product.classList.remove("d-none");   // show
        } else {
            product.classList.add("d-none");      // hide
        }
    });
}

filterButtons.forEach(function (button) {
    button.addEventListener("click", function (event) {
        const clicked = event.currentTarget;

        // Move the "active" highlight to the clicked button
        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });
        clicked.classList.add("active");

        filterProducts(clicked.dataset.filter);
    });
});


/* =========================================================
   6. NEWSLETTER FORM VALIDATION
   ========================================================= */
const newsletterForm = document.getElementById("newsletterForm");
const emailInput = document.getElementById("newsletterEmail");
const errorMsg = document.getElementById("newsletterError");
const successMsg = document.getElementById("newsletterSuccess");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

newsletterForm.addEventListener("submit", function (event) {
    event.preventDefault();                      // stop the page from reloading

    const email = emailInput.value.trim();

    if (emailPattern.test(email)) {
        // Valid: hide error, show success, clear the box
        emailInput.classList.remove("is-invalid");
        errorMsg.classList.add("d-none");
        successMsg.classList.remove("d-none");
        newsletterForm.reset();

        setTimeout(function () {
            successMsg.classList.add("d-none");
        }, 5000);
    } else {
        // Invalid: show error, hide success, put the cursor back in the box
        emailInput.classList.add("is-invalid");
        errorMsg.classList.remove("d-none");
        successMsg.classList.add("d-none");
        emailInput.focus();
    }
});

// Clear the error as soon as the user starts fixing the email
emailInput.addEventListener("input", function () {
    emailInput.classList.remove("is-invalid");
    errorMsg.classList.add("d-none");
});
