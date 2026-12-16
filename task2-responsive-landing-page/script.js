const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle?.querySelector("i");

function readPreference(key, fallback) {
  try {
    return localStorage.getItem(key) ?? fallback;
  } catch {
    return fallback;
  }
}

function savePreference(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // The page still works for this visit when browser storage is unavailable.
  }
}

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark-mode", isDark);
  if (themeIcon) themeIcon.className = isDark ? "bi bi-sun" : "bi bi-moon";
  if (themeToggle) {
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
  }
}

applyTheme(readPreference("primeTheme", "light"));
themeToggle?.addEventListener("click", () => {
  const nextTheme = document.body.classList.contains("dark-mode") ? "light" : "dark";
  applyTheme(nextTheme);
  savePreference("primeTheme", nextTheme);
});

const mainMenu = document.getElementById("mainMenu");
document.querySelectorAll("#mainMenu .nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    if (mainMenu?.classList.contains("show") && window.bootstrap?.Collapse) {
      window.bootstrap.Collapse.getOrCreateInstance(mainMenu, { toggle: false }).hide();
    }
  });
});

const cartBadge = document.getElementById("cartCount");
const cartLink = document.querySelector(".cart-link");
const cartToast = document.getElementById("cartToast");
const toastMessage = document.getElementById("toastMessage");
const addButtons = document.querySelectorAll(".add-to-cart");

const savedCartCount = Number(readPreference("primeCartCount", "0"));
let cartCount = Number.isSafeInteger(savedCartCount) && savedCartCount > 0 ? savedCartCount : 0;

function updateCart(count) {
  cartCount = count;
  if (cartBadge) cartBadge.textContent = String(cartCount);
  if (cartLink) cartLink.setAttribute("aria-label", `Shopping bag, ${cartCount} ${cartCount === 1 ? "item" : "items"}`);
  savePreference("primeCartCount", String(cartCount));
}

updateCart(cartCount);

addButtons.forEach((button) => {
  button.addEventListener("click", (event) => {
    const product = event.currentTarget;
    const name = product.dataset.name || "Item";
    const price = Number(product.dataset.price);
    updateCart(cartCount + 1);
    if (toastMessage) {
      const priceText = Number.isFinite(price) && price > 0 ? ` (₦${price.toLocaleString("en-NG")})` : "";
      toastMessage.textContent = `${name}${priceText} added to your bag.`;
    }
    if (cartToast && window.bootstrap?.Toast) {
      window.bootstrap.Toast.getOrCreateInstance(cartToast).show();
    }
  });
});

const filterButtons = document.querySelectorAll(".filter-btn");
const products = document.querySelectorAll(".product-item");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const category = button.dataset.filter;
    filterButtons.forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle("active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    });
    products.forEach((product) => {
      product.classList.toggle("d-none", category !== "all" && product.dataset.category !== category);
    });
  });
});

const newsletterForm = document.getElementById("newsletterForm");
const emailInput = document.getElementById("newsletterEmail");
const newsletterMessage = document.getElementById("newsletterMessage");

newsletterForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!emailInput || !newsletterMessage) return;

  if (!emailInput.value.trim() || !emailInput.validity.valid) {
    emailInput.setAttribute("aria-invalid", "true");
    newsletterMessage.textContent = "Please enter a valid email address.";
    newsletterMessage.className = "newsletter-message error";
    emailInput.focus();
    return;
  }

  emailInput.removeAttribute("aria-invalid");
  newsletterMessage.textContent = "Thanks! Your email passes validation. Newsletter sign-up is not connected in this demo yet.";
  newsletterMessage.className = "newsletter-message success";
  newsletterForm.reset();
});

emailInput?.addEventListener("input", () => {
  if (emailInput.validity.valid) {
    emailInput.removeAttribute("aria-invalid");
    if (newsletterMessage?.classList.contains("error")) {
      newsletterMessage.textContent = "By joining, you agree to receive occasional notes from Prime Wears.";
      newsletterMessage.className = "newsletter-message";
    }
  }
});
