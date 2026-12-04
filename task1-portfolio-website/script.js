/* =========================================================
   1. FOOTER YEAR: always shows the current year
   ========================================================= */
document.getElementById("year").textContent = new Date().getFullYear();


/* =========================================================
   2. LIGHT / DARK THEME TOGGLE (remembered with localStorage)
   ========================================================= */
const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle.querySelector("i");   // the <i> icon inside the button

// Apply a theme: "dark" or "light"
function applyTheme(theme) {
    if (theme === "dark") {
        document.body.classList.add("dark-mode");
        themeIcon.className = "bi bi-sun-fill";      // show a sun: click to go light
    } else {
        document.body.classList.remove("dark-mode");
        themeIcon.className = "bi bi-moon-fill";     // show a moon: click to go dark
    }
}

// On page load: use the saved theme, or "light" if nothing is saved yet
applyTheme(localStorage.getItem("theme") || "light");

// On click: switch to the other theme and save the choice
themeToggle.addEventListener("click", function () {
    const isDark = document.body.classList.contains("dark-mode");
    const newTheme = isDark ? "light" : "dark";
    applyTheme(newTheme);
    localStorage.setItem("theme", newTheme);
});


/* =========================================================
   3. CLOSE THE MOBILE MENU AFTER CLICKING A LINK
   (otherwise the open menu covers the section you jumped to)
   ========================================================= */
const mainMenu = document.getElementById("mainMenu");
const navLinks = document.querySelectorAll("#mainMenu .nav-link");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        // "show" is the class Bootstrap adds while the menu is open
        if (mainMenu.classList.contains("show")) {
            bootstrap.Collapse.getOrCreateInstance(mainMenu, { toggle: false }).hide();
        }
    });
});


/* =========================================================
   4. CONTACT FORM VALIDATION
   ========================================================= */
const form = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const subjectInput = document.getElementById("subject");
const messageInput = document.getElementById("message");
const successMsg = document.getElementById("successMsg");

const allFields = [nameInput, emailInput, subjectInput, messageInput];

// Email pattern: something @ something . something, with no spaces
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Mark one field as valid (green) or invalid (red + error message).
// Returns true/false so we can remember the result.
function setFieldState(input, isValid) {
    if (isValid) {
        input.classList.remove("is-invalid");
        input.classList.add("is-valid");
    } else {
        input.classList.remove("is-valid");
        input.classList.add("is-invalid");
    }
    return isValid;
}

form.addEventListener("submit", function (event) {
    event.preventDefault();               // stop the page from reloading
    successMsg.classList.add("d-none");   // hide any old success message

    // Check EVERY field, so the user sees all the errors at once
    const nameOk = setFieldState(nameInput, nameInput.value.trim().length >= 2);
    const emailOk = setFieldState(emailInput, emailPattern.test(emailInput.value.trim()));
    const subjectOk = setFieldState(subjectInput, subjectInput.value.trim().length >= 3);
    const messageOk = setFieldState(messageInput, messageInput.value.trim().length >= 10);

    if (nameOk && emailOk && subjectOk && messageOk) {
        // All valid: show success, clear the form, remove green borders
        successMsg.classList.remove("d-none");
        form.reset();
        allFields.forEach(function (field) {
            field.classList.remove("is-valid");
        });

        // Hide the success message again after 5 seconds
        setTimeout(function () {
            successMsg.classList.add("d-none");
        }, 5000);
    } else {
        // Move the cursor to the first field with an error
        form.querySelector(".is-invalid").focus();
    }
});

// Remove a field's red error as soon as the user starts fixing it
allFields.forEach(function (field) {
    field.addEventListener("input", function () {
        field.classList.remove("is-invalid");
    });
});