// Mobile nav toggle
const toggle = document.querySelector(".nav-toggle");
const menu = document.getElementById("nav-menu");
if (toggle && menu) {
  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
  // Close the menu after tapping a link
  menu.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      menu.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    })
  );
}

// Current year in the footer
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Quote form — for now, opens the visitor's email app addressed to Top Clean.
// (Later this can post straight into the CRM as a new lead.)
const form = document.getElementById("quoteForm");
const note = document.getElementById("formNote");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const v = (id) => (document.getElementById(id)?.value || "").trim();
    const name = v("name");
    const phone = v("phone");
    if (!name || !phone) {
      note.textContent = "Please add your name and phone number.";
      note.className = "form-note err";
      return;
    }
    const body = [
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${v("email")}`,
      `Address/area: ${v("address")}`,
      `Service: ${v("service")}`,
      "",
      v("message"),
    ].join("\n");
    const subject = `Free estimate request — ${name}`;
    window.location.href = `mailto:info@topcleanmd.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    note.textContent = "Opening your email app… or just call us at (443) 983-6317.";
    note.className = "form-note ok";
  });
}
