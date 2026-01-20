/* 1. Scroll ke Atas Halaman  */
function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

/* 2. Konfirmasi Link Eksternal */
function confirmExternalLink(url) {
  const confirmation = confirm(
    "Anda akan membuka situs eksternal. Lanjutkan?"
  );

  if (confirmation) {
    window.open(url, "_blank");
  }
}

/* 3. Toggle Teks (FAQ / Edukasi) */
function toggleText(elementId) {
  const element = document.getElementById(elementId);
  if (!element) return;

  element.style.display =
    element.style.display === "none" ? "block" : "none";
}

/* 4. Dark Mode Toggle + Auto Icon */
function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");

  const isDark = document.body.classList.contains("dark-mode");
  localStorage.setItem("darkMode", isDark ? "enabled" : "disabled");

  updateDarkModeIcon(isDark);
}

/* Update icon 🌙 / ☀️ */
function updateDarkModeIcon(isDark) {
  const icon = isDark ? "☀️" : "🌙";

  const mobileBtn = document.getElementById("darkToggleMobile");
  const desktopBtn = document.getElementById("darkToggleDesktop");

  if (mobileBtn) mobileBtn.textContent = icon;
  if (desktopBtn) desktopBtn.textContent = icon;
}

document.addEventListener("DOMContentLoaded", function () {
  const isDark = localStorage.getItem("darkMode") === "enabled";

  if (isDark) {
    document.body.classList.add("dark-mode");
  }

  updateDarkModeIcon(isDark);
});


/* Load Dark Mode Preference */
document.addEventListener("DOMContentLoaded", function () {
  const isDark = localStorage.getItem("darkMode") === "enabled";

  if (isDark) {
    document.body.classList.add("dark-mode");
  }

  updateDarkModeIcon(isDark);
});

/* 6. Scroll Button Visibility */
window.addEventListener("scroll", function () {
  const scrollBtn = document.getElementById("scrollTopBtn");
  if (!scrollBtn) return;

  scrollBtn.style.display =
    window.scrollY > 200 ? "block" : "none";
});

/* 7. Inisialisasi Tooltip Bootstrap */
document.addEventListener("DOMContentLoaded", function () {
  const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');
  tooltipTriggerList.forEach(el => {
    new bootstrap.Tooltip(el);
  });
});

document.addEventListener("DOMContentLoaded", function () {

/* 8. TOAST SUBMIT FORM */
  const form = document.getElementById("formPertanyaan");
  const toastEl = document.getElementById("toastSuccess");

  if (form && toastEl) {
    const toast = new bootstrap.Toast(toastEl);

    form.addEventListener("submit", function (e) {
      e.preventDefault(); 
      toast.show();
      form.reset();
    });
  }
});