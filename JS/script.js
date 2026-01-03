// ==================== GLOBAL VARIABLES ====================
let cart = JSON.parse(localStorage.getItem("ruqyahCart")) || [];
const YOUR_WHATSAPP_NUMBER = "6281249754275";

// ==================== DOM ELEMENTS ====================
const navbarNav = document.querySelector(".navbar-nav");
const hamburgerMenu = document.querySelector("#hamburger-menu");
const mobileBackdrop = document.querySelector("#mobileBackdrop");
const navbar = document.querySelector(".navbar");
const darkModeToggle = document.querySelector(".dark-mode-toggle");
const body = document.body;
const shoppingCart = document.querySelector("#shopping-cart");
const cartBadge = document.querySelector(".cart-badge");
const searchButton = document.querySelector("#search");
const whatsappFloat = document.querySelector("#whatsappFloat");
const directWhatsApp = document.querySelector("#directWhatsApp");
const whatsappSocial = document.querySelector("#whatsappSocial");
const contactForm = document.querySelector("#contactForm");
const addToCartButtons = document.querySelectorAll(".add-to-cart-btn");

// ==================== INITIALIZATION ====================
document.addEventListener("DOMContentLoaded", function () {
  console.log("Ruqyah Anywhere Website loaded!");

  // Initialize all features
  initializeMobileMenu();
  initializeNavbarScroll();
  initializeDarkMode();
  initializeCartSystem();
  initializeSearch();
  initializeWhatsAppFeatures();
  initializeFormValidation();
  initializeSmoothScroll();
  initializeAnimations();

  // Update cart count on load
  updateCartCount();

  // Initialize Feather Icons
  if (typeof feather !== "undefined") {
    feather.replace();
  }

  // Test notification
  setTimeout(() => {
    showNotification("Website Ruqyah Anywhere siap!", "success");
  }, 1000);
});

// ==================== MOBILE MENU ====================
function initializeMobileMenu() {
  if (!hamburgerMenu || !navbarNav) return;

  // Toggle mobile menu function
  function toggleMobileMenu() {
    const isActive = navbarNav.classList.contains("active");

    navbarNav.classList.toggle("active");
    hamburgerMenu.classList.toggle("active");

    if (mobileBackdrop) {
      mobileBackdrop.classList.toggle("active");
    }

    // Toggle body scroll
    body.style.overflow = isActive ? "auto" : "hidden";

    // Toggle hamburger icon
    const icon = hamburgerMenu.querySelector("i");
    if (icon) {
      if (!isActive) {
        icon.setAttribute("data-feather", "x");
      } else {
        icon.setAttribute("data-feather", "menu");
      }
      if (typeof feather !== "undefined") {
        feather.replace();
      }
    }
  }

  // Hamburger menu click event
  hamburgerMenu.addEventListener("click", function (e) {
    e.preventDefault();
    e.stopPropagation();
    toggleMobileMenu();
  });

  // Backdrop click event
  if (mobileBackdrop) {
    mobileBackdrop.addEventListener("click", function () {
      if (navbarNav.classList.contains("active")) {
        toggleMobileMenu();
      }
    });
  }

  // Close menu when clicking on nav links
  const navLinks = navbarNav.querySelectorAll("a");
  navLinks.forEach((link) => {
    link.addEventListener("click", function () {
      if (navbarNav.classList.contains("active")) {
        toggleMobileMenu();
      }
    });
  });

  // Close menu on escape key
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && navbarNav.classList.contains("active")) {
      toggleMobileMenu();
    }
  });

  // Close menu on window resize to desktop
  window.addEventListener("resize", function () {
    if (window.innerWidth > 768 && navbarNav.classList.contains("active")) {
      toggleMobileMenu();
    }
  });
}

// ==================== NAVBAR SCROLL EFFECT ====================
function initializeNavbarScroll() {
  if (!navbar) return;

  window.addEventListener("scroll", function () {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });
}

// ==================== DARK MODE ====================
function initializeDarkMode() {
  if (!darkModeToggle) return;

  // Check for saved dark mode preference
  const isDarkMode = localStorage.getItem("darkMode") === "true";
  if (isDarkMode) {
    body.classList.add("dark-mode");
    updateDarkModeIcon(true);
  }

  // Dark mode toggle click event
  darkModeToggle.addEventListener("click", function () {
    body.classList.toggle("dark-mode");
    const isDark = body.classList.contains("dark-mode");

    // Save preference to localStorage
    localStorage.setItem("darkMode", isDark);

    // Update icon
    updateDarkModeIcon(isDark);

    // Show notification
    showNotification(`Mode ${isDark ? "gelap" : "terang"} diaktifkan`, "info");
  });

  // Update dark mode icon
  function updateDarkModeIcon(isDark) {
    const icon = darkModeToggle.querySelector("i");
    if (icon) {
      icon.setAttribute("data-feather", isDark ? "sun" : "moon");
      if (typeof feather !== "undefined") {
        feather.replace();
      }
    }
  }
}

// ==================== CART SYSTEM ====================
function initializeCartSystem() {
  if (!shoppingCart) return;

  // Shopping cart click event
  shoppingCart.addEventListener("click", function (e) {
    e.preventDefault();
    openCartModal();
  });

  // Add to cart buttons
  addToCartButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const productName = this.getAttribute("data-product");
      const price = parseInt(this.getAttribute("data-price"));

      addToCart(productName, price);

      // Animation feedback
      this.textContent = "✓ Ditambahkan";
      this.style.background = "#4CAF50";

      setTimeout(() => {
        this.textContent = "+ Keranjang";
        this.style.background = "";
      }, 1500);
    });
  });
}

// Add item to cart
function addToCart(productName, price) {
  // Check if product already exists in cart
  const existingItemIndex = cart.findIndex((item) => item.name === productName);

  if (existingItemIndex !== -1) {
    // Update quantity if item exists
    cart[existingItemIndex].quantity += 1;
  } else {
    // Add new item
    cart.push({
      id: Date.now(),
      name: productName,
      price: price,
      quantity: 1,
    });
  }

  // Save to localStorage
  localStorage.setItem("ruqyahCart", JSON.stringify(cart));

  // Update UI
  updateCartCount();

  // Show notification
  showNotification(`${productName} ditambahkan ke keranjang!`, "success");
}

// Update cart count badge
function updateCartCount() {
  if (!cartBadge) return;

  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  if (totalItems > 0) {
    cartBadge.textContent = totalItems;
    cartBadge.style.display = "block";
  } else {
    cartBadge.style.display = "none";
  }
}

// Open cart modal
function openCartModal() {
  // Remove existing modal if any
  const existingModal = document.querySelector(".cart-modal");
  if (existingModal) {
    existingModal.remove();
  }

  // Create modal
  const modal = document.createElement("div");
  modal.className = "cart-modal";
  modal.innerHTML = `
        <div class="cart-content">
            <div class="cart-header">
                <h3><i data-feather="shopping-cart"></i> Keranjang Belanja</h3>
                <span class="close-cart">&times;</span>
            </div>
            <div class="cart-items">
                ${renderCartItems()}
            </div>
            <div class="cart-footer">
                <div class="cart-total">
                    <span>Total:</span>
                    <span class="total-price">Rp ${calculateCartTotal().toLocaleString()}</span>
                </div>
                <div class="cart-actions">
                    <button class="btn clear-cart">Hapus Semua</button>
                    <button class="btn checkout-btn">Checkout via WhatsApp</button>
                </div>
            </div>
        </div>
    `;

  document.body.appendChild(modal);

  // Initialize modal functionality
  initializeCartModal(modal);

  // Show modal
  setTimeout(() => {
    modal.classList.add("active");
  }, 10);
}

// Render cart items for modal
function renderCartItems() {
  if (cart.length === 0) {
    return '<p class="empty-cart">Keranjang masih kosong</p>';
  }

  return cart
    .map(
      (item, index) => `
        <div class="cart-item" data-index="${index}">
            <div class="item-info">
                <h4>${item.name}</h4>
                <p>Rp ${item.price.toLocaleString()} x ${item.quantity}</p>
                <p class="item-subtotal">Subtotal: Rp ${(
                  item.price * item.quantity
                ).toLocaleString()}</p>
            </div>
            <div class="item-actions">
                <div class="quantity-control">
                    <button class="qty-btn minus" data-index="${index}">-</button>
                    <span class="qty-display">${item.quantity}</span>
                    <button class="qty-btn plus" data-index="${index}">+</button>
                </div>
                <button class="delete-item" data-index="${index}" title="Hapus">
                    <i data-feather="trash-2"></i>
                </button>
            </div>
        </div>
    `
    )
    .join("");
}

// Calculate cart total
function calculateCartTotal() {
  return cart.reduce((total, item) => total + item.price * item.quantity, 0);
}

// Initialize cart modal functionality
function initializeCartModal(modal) {
  // Close button
  const closeBtn = modal.querySelector(".close-cart");
  closeBtn.addEventListener("click", () => {
    modal.classList.remove("active");
    setTimeout(() => modal.remove(), 300);
  });

  // Close when clicking backdrop
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.remove("active");
      setTimeout(() => modal.remove(), 300);
    }
  });

  // Quantity buttons
  modal.querySelectorAll(".qty-btn.minus").forEach((btn) => {
    btn.addEventListener("click", function () {
      const index = parseInt(this.getAttribute("data-index"));
      updateCartItemQuantity(index, -1);
    });
  });

  modal.querySelectorAll(".qty-btn.plus").forEach((btn) => {
    btn.addEventListener("click", function () {
      const index = parseInt(this.getAttribute("data-index"));
      updateCartItemQuantity(index, 1);
    });
  });

  // Delete buttons
  modal.querySelectorAll(".delete-item").forEach((btn) => {
    btn.addEventListener("click", function () {
      const index = parseInt(this.getAttribute("data-index"));
      removeCartItem(index);
    });
  });

  // Clear cart button
  const clearBtn = modal.querySelector(".clear-cart");
  clearBtn.addEventListener("click", clearCart);

  // Checkout button
  const checkoutBtn = modal.querySelector(".checkout-btn");
  checkoutBtn.addEventListener("click", checkoutCart);

  // Update Feather Icons
  if (typeof feather !== "undefined") {
    feather.replace();
  }
}

// Update cart item quantity
function updateCartItemQuantity(index, change) {
  if (index >= 0 && index < cart.length) {
    cart[index].quantity += change;

    // Remove item if quantity is 0 or less
    if (cart[index].quantity <= 0) {
      removeCartItem(index);
      return;
    }

    // Save to localStorage
    localStorage.setItem("ruqyahCart", JSON.stringify(cart));

    // Update UI
    updateCartUI();
  }
}

// Remove item from cart
function removeCartItem(index) {
  if (index >= 0 && index < cart.length) {
    const itemName = cart[index].name;
    cart.splice(index, 1);

    // Save to localStorage
    localStorage.setItem("ruqyahCart", JSON.stringify(cart));

    // Update UI
    updateCartUI();

    // Show notification
    showNotification(`${itemName} dihapus dari keranjang`, "info");
  }
}

// Clear entire cart
function clearCart() {
  if (cart.length === 0) return;

  if (confirm("Apakah Anda yakin ingin menghapus semua item dari keranjang?")) {
    cart = [];
    localStorage.setItem("ruqyahCart", JSON.stringify(cart));
    updateCartUI();
    showNotification("Semua item dihapus dari keranjang", "info");
  }
}

// Update cart UI (modal and badge)
function updateCartUI() {
  updateCartCount();

  const modal = document.querySelector(".cart-modal");
  if (modal) {
    const cartItems = modal.querySelector(".cart-items");
    const totalPrice = modal.querySelector(".total-price");

    if (cartItems) {
      cartItems.innerHTML = renderCartItems();
    }

    if (totalPrice) {
      totalPrice.textContent = `Rp ${calculateCartTotal().toLocaleString()}`;
    }

    // Reinitialize modal events
    initializeCartModal(modal);
  }
}

// Checkout via WhatsApp
function checkoutCart() {
  if (cart.length === 0) {
    showNotification("Keranjang masih kosong!", "error");
    return;
  }

  // Format WhatsApp message
  const itemsList = cart
    .map(
      (item) =>
        `• ${item.name} (${item.quantity}x) = Rp ${(
          item.price * item.quantity
        ).toLocaleString()}`
    )
    .join("%0A");

  const total = calculateCartTotal();
  const currentDate = new Date().toLocaleDateString("id-ID", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const message = `*PESANAN RUQYAH ANYWHERE*%0A%0A📅 *Tanggal:* ${currentDate}%0A%0A📋 *DETAIL PESANAN:*%0A${itemsList}%0A%0A💰 *TOTAL:* Rp ${total.toLocaleString()}%0A%0A📌 *DATA PEMESAN:*%0ANama: [ISI NAMA ANDA]%0AAlamat: [ISI ALAMAT LENGKAP]%0ANo. HP: [ISI NO HP]%0A%0A_*Note:* Pesanan akan diproses setelah konfirmasi pembayaran._%0A%0ATerima kasih!`;

  // Open WhatsApp
  openWhatsApp(message);

  // Close cart modal
  const modal = document.querySelector(".cart-modal");
  if (modal) {
    modal.classList.remove("active");
    setTimeout(() => modal.remove(), 300);
  }
}

// ==================== SEARCH FUNCTIONALITY ====================
function initializeSearch() {
  if (!searchButton) return;

  searchButton.addEventListener("click", function (e) {
    e.preventDefault();

    const searchTerm = prompt(
      "Cari produk (contoh: Original, Chocolate, dll):"
    );
    if (searchTerm && searchTerm.trim() !== "") {
      searchProducts(searchTerm.trim());
    }
  });
}

// Search products function
function searchProducts(term) {
  const menuCards = document.querySelectorAll(".menu-card");
  let found = false;

  menuCards.forEach((card) => {
    const title = card
      .querySelector(".menu-card-title")
      .textContent.toLowerCase();

    if (title.includes(term.toLowerCase())) {
      // Highlight found product
      card.style.boxShadow = "0 0 0 3px var(--primary)";
      card.style.animation = "none";
      setTimeout(() => {
        card.style.animation = "fadeInUp 0.5s ease";
      }, 10);

      // Scroll to product
      card.scrollIntoView({ behavior: "smooth", block: "center" });
      found = true;

      // Remove highlight after 3 seconds
      setTimeout(() => {
        card.style.boxShadow = "";
      }, 3000);
    } else {
      // Dim other products
      card.style.opacity = "0.5";
    }
  });

  // Reset opacity after 3 seconds
  setTimeout(() => {
    menuCards.forEach((card) => {
      card.style.opacity = "";
    });
  }, 3000);

  if (!found) {
    showNotification(`Produk "${term}" tidak ditemukan`, "error");
  }
}

// ==================== WHATSAPP FEATURES ====================
function initializeWhatsAppFeatures() {
  // Update WhatsApp number display
  updateWhatsAppNumber();

  // WhatsApp float button
  if (whatsappFloat) {
    whatsappFloat.addEventListener("click", function (e) {
      e.preventDefault();
      openWhatsApp("Halo, saya tertarik dengan produk Ruqyah Anywhere!");
    });
  }

  // Direct WhatsApp button
  if (directWhatsApp) {
    directWhatsApp.addEventListener("click", function (e) {
      e.preventDefault();
      openWhatsApp("Halo, saya ingin bertanya tentang produk Ruqyah Anywhere.");
    });
  }

  // WhatsApp social icon
  if (whatsappSocial) {
    whatsappSocial.addEventListener("click", function (e) {
      e.preventDefault();
      openWhatsApp("Halo dari website Ruqyah Anywhere!");
    });
  }
}

// Update WhatsApp number display
function updateWhatsAppNumber() {
  const whatsappNumberElement = document.querySelector("#whatsappNumber");
  if (whatsappNumberElement && YOUR_WHATSAPP_NUMBER) {
    // Format number for display
    const formattedNumber = YOUR_WHATSAPP_NUMBER.replace(
      /(\d{2})(\d{3})(\d{4})(\d{4})/,
      "+$1 $2-$3-$4"
    );
    whatsappNumberElement.textContent = formattedNumber;
  }
}

// Open WhatsApp function
function openWhatsApp(message = "") {
  // Clean phone number (remove non-digits)
  const cleanNumber = YOUR_WHATSAPP_NUMBER.replace(/\D/g, "");

  // Validate phone number
  if (!cleanNumber || cleanNumber.length < 10) {
    showNotification("Nomor WhatsApp tidak valid!", "error");
    return;
  }

  // Create WhatsApp URL
  const whatsappUrl = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(
    message
  )}`;

  // Open in new tab
  window.open(whatsappUrl, "_blank");
}

// ==================== FORM VALIDATION ====================
function initializeFormValidation() {
  if (!contactForm) return;

  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Get form values
    const nama = document.querySelector("#nama").value.trim();
    const email = document.querySelector("#email").value.trim();
    const phone = document.querySelector("#phone").value.trim();
    const message = document.querySelector("#message").value.trim();

    // Validate form
    if (!nama || !email || !phone) {
      showNotification("Harap isi semua field yang wajib!", "error");
      return;
    }

    if (!isValidEmail(email)) {
      showNotification("Format email tidak valid!", "error");
      return;
    }

    if (!isValidPhone(phone)) {
      showNotification("Format nomor HP tidak valid!", "error");
      return;
    }

    // Simulate form submission
    const submitBtn = contactForm.querySelector(".btn");
    const originalText = submitBtn.textContent;

    submitBtn.textContent = "Mengirim...";
    submitBtn.disabled = true;

    // Simulate API call
    setTimeout(() => {
      // Send to WhatsApp instead
      const whatsappMessage = `*PESAN DARI WEBSITE*%0A%0ANama: ${nama}%0AEmail: ${email}%0ANo. HP: ${phone}%0APesan: ${
        message || "Tidak ada pesan tambahan"
      }`;
      openWhatsApp(whatsappMessage);

      // Reset form
      contactForm.reset();

      // Reset button
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;

      // Show success message
      showNotification(
        "Pesan berhasil dikirim! Membuka WhatsApp...",
        "success"
      );
    }, 1500);
  });
}

// Email validation
function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

// Phone validation
function isValidPhone(phone) {
  const re = /^[\d\s\-\+\(\)]{10,}$/;
  return re.test(phone);
}

// ==================== SMOOTH SCROLL ====================
function initializeSmoothScroll() {
  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href");

      // Skip if href is just "#"
      if (href === "#") return;

      // Find target element
      const targetElement = document.querySelector(href);
      if (!targetElement) return;

      e.preventDefault();

      // Calculate scroll position
      const navbarHeight = navbar.offsetHeight;
      const targetPosition = targetElement.offsetTop - navbarHeight;

      // Smooth scroll
      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    });
  });
}

// ==================== ANIMATIONS ====================
function initializeAnimations() {
  // Intersection Observer for fade-in animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animated");
      }
    });
  }, observerOptions);

  // Observe elements
  document
    .querySelectorAll(".menu-card, .about-img, .contact .row")
    .forEach((el) => {
      observer.observe(el);
    });
}

// ==================== NOTIFICATION SYSTEM ====================
function showNotification(message, type = "info") {
  // Remove existing notifications
  const existingNotifications = document.querySelectorAll(".notification");
  existingNotifications.forEach((notification) => {
    notification.classList.add("hiding");
    setTimeout(() => notification.remove(), 300);
  });

  // Create notification
  const notification = document.createElement("div");
  notification.className = `notification ${type}`;

  // Set icon based on type
  let icon = "info";
  if (type === "success") icon = "check-circle";
  if (type === "error") icon = "alert-circle";
  if (type === "warning") icon = "alert-triangle";

  notification.innerHTML = `
        <i data-feather="${icon}"></i>
        <span>${message}</span>
    `;

  document.body.appendChild(notification);

  // Initialize Feather icon
  if (typeof feather !== "undefined") {
    feather.replace();
  }

  // Auto remove after 4 seconds
  setTimeout(() => {
    notification.classList.add("hiding");
    setTimeout(() => {
      if (notification.parentNode) {
        notification.remove();
      }
    }, 300);
  }, 4000);

  // Click to dismiss
  notification.addEventListener("click", function () {
    this.classList.add("hiding");
    setTimeout(() => {
      if (this.parentNode) {
        this.remove();
      }
    }, 300);
  });
}

// ==================== WINDOW LOAD EVENT ====================
window.addEventListener("load", function () {
  // Update cart count
  updateCartCount();

  // Update WhatsApp number
  updateWhatsAppNumber();

  // Show welcome message
  setTimeout(() => {
    console.log("Website Ruqyah Anywhere fully loaded!");
  }, 500);
});

// ==================== ERROR HANDLING ====================
window.addEventListener("error", function (e) {
  console.error("Website error:", e.error);
});

// ==================== SERVICE WORKER (PWA) - OPTIONAL ====================
if ("serviceWorker" in navigator) {
  window.addEventListener("load", function () {
    navigator.serviceWorker
      .register("/service-worker.js")
      .then((registration) => {
        console.log("ServiceWorker registration successful");
      })
      .catch((err) => {
        console.log("ServiceWorker registration failed: ", err);
      });
  });
}
