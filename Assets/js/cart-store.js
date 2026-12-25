// Assets/js/cart-store.js - Quản lý giỏ hàng & đăng nhập (VUONG ATELIER)
const CartStore = (() => {
  const CART_KEY = "vuong_atelier_cart";
  const USER_KEY = "vuong_atelier_user";

  function readCart() {
    try {
      const raw = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
      return Array.isArray(raw) ? raw : [];
    } catch {
      return [];
    }
  }

  function writeCart(items) {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
    updateCartBadge();
  }

  function clampQty(value) {
    const qty = Math.round(Number(value));
    return Number.isFinite(qty) ? Math.min(20, Math.max(1, qty)) : 1;
  }

  function normalizeItem(item) {
    const qty = clampQty(item.qty ?? item.quantity ?? 1);
    return {
      ...item,
      id: item.id,
      size: String(item.size ?? "").trim(),
      price: Number(item.price) || 0,
      qty,
      quantity: qty
    };
  }

  function getCart() {
    return readCart().map(normalizeItem);
  }

  function addItem(product, size = "M", quantity = 1) {
    const items = getCart();
    const cleanSize = String(size ?? "").trim();
    const addQty = clampQty(quantity);

    const existing = items.find(
      (it) => String(it.id) === String(product.id) && it.size === cleanSize
    );

    if (existing) {
      existing.qty = clampQty(existing.qty + addQty);
      existing.quantity = existing.qty;
    } else {
      items.push(
        normalizeItem({
          id: product.id,
          code: product.code,
          name: product.name,
          price: product.price,
          image: product.image,
          size: cleanSize,
          qty: addQty,
          quantity: addQty
        })
      );
    }

    writeCart(items);
    return items;
  }

  function updateQuantity(id, size, newQty) {
    const cleanSize = String(size ?? "").trim();
    const safeQty = clampQty(newQty);
    const items = getCart().map((it) => {
      if (String(it.id) === String(id) && it.size === cleanSize) {
        return { ...it, qty: safeQty, quantity: safeQty };
      }
      return it;
    });
    writeCart(items);
    return items;
  }

  function removeItem(id, size) {
    const cleanSize = String(size ?? "").trim();
    const items = getCart().filter(
      (it) => !(String(it.id) === String(id) && it.size === cleanSize)
    );
    writeCart(items);
    return items;
  }

  function clearCart() {
    localStorage.removeItem(CART_KEY);
    updateCartBadge();
    return [];
  }

  function getTotalCount() {
    return getCart().reduce((sum, it) => sum + (Number(it.qty) || 0), 0);
  }

  function updateCartBadge() {
    const total = getTotalCount();
    document.querySelectorAll(".js-cart-count").forEach((el) => {
      el.textContent = total;
    });
  }

  // Hỗ trợ hiển thị trạng thái đăng nhập trên Navbar (nếu có)
  function getUser() {
    try {
      return JSON.parse(localStorage.getItem(USER_KEY) || "null");
    } catch {
      return null;
    }
  }

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[ch]));
  }

  function renderNavUser() {
    const box = document.getElementById("navUserArea");
    if (!box) return;
    const user = getUser();
    if (user && user.name) {
      box.innerHTML = `
        <div class="dropdown">
          <button class="btn btn-sm btn-outline-gold dropdown-toggle" data-bs-toggle="dropdown">
            <i class="bi bi-person-check me-1"></i>${escapeHtml(user.name)}
          </button>
          <ul class="dropdown-menu dropdown-menu-dark dropdown-menu-end">
            <li><button class="dropdown-item text-danger" id="btnNavLogout">Đăng xuất</button></li>
          </ul>
        </div>
      `;
      const btn = document.getElementById("btnNavLogout");
      if (btn) {
        btn.addEventListener("click", () => {
          localStorage.removeItem(USER_KEY);
          window.location.reload();
        });
      }
    }
  }

  // Navbar 2 cấp: mở submenu trên mobile, đóng menu khi chọn liên kết
  function initNavbarInteractions() {
    const nav = document.getElementById("mainNavbar");
    if (!nav) return;

    const isMobileNav = () => window.matchMedia("(max-width: 991.98px)").matches;

    function closeSubmenus(scope = nav) {
      scope.querySelectorAll(".dropdown-submenu > .dropdown-menu.show").forEach((menu) => {
        menu.classList.remove("show");
        const toggle = menu.previousElementSibling;
        if (toggle) toggle.setAttribute("aria-expanded", "false");
      });
    }

    nav.querySelectorAll("[data-submenu-toggle]").forEach((toggle) => {
      toggle.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        if (!isMobileNav()) return;

        const submenu = toggle.nextElementSibling;
        if (!submenu || !submenu.classList.contains("dropdown-menu")) return;

        const willOpen = !submenu.classList.contains("show");
        closeSubmenus(toggle.closest(".dropdown-submenu").parentElement);
        submenu.classList.toggle("show", willOpen);
        toggle.setAttribute("aria-expanded", String(willOpen));
      });
    });

    nav.querySelectorAll(".dropdown").forEach((dropdown) => {
      dropdown.addEventListener("hidden.bs.dropdown", () => closeSubmenus(dropdown));
    });

    window.addEventListener("resize", () => {
      if (!isMobileNav()) closeSubmenus();
    });

    const collapseEl = document.getElementById("navMenu");
    if (collapseEl) {
      nav.querySelectorAll("#navMenu a.nav-link, #navMenu .dropdown-item").forEach((link) => {
        link.addEventListener("click", () => {
          if (link.matches(".dropdown-toggle, [data-bs-toggle='dropdown'], [data-submenu-toggle]")) return;
          if (collapseEl.classList.contains("show")) {
            bootstrap.Collapse.getOrCreateInstance(collapseEl, { toggle: false }).hide();
          }
        });
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    updateCartBadge();
    renderNavUser();
    initNavbarInteractions();
  });

  return {
    getCart,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    getTotalCount,
    updateCartBadge
  };
})();