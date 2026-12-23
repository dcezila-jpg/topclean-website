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

// Quote form: sends the request to Top Clean by email, without leaving the page.
const ESTIMATE_URL = "https://crm.topcleanmd.com/api/estimate-request";
const form = document.getElementById("quoteForm");
const note = document.getElementById("formNote");
if (form) {
  const button = form.querySelector("button[type=submit]");
  const label = button.textContent;
  const say = (text, kind) => {
    note.textContent = text;
    note.className = `form-note ${kind}`;
    if (text) note.scrollIntoView({ block: "center", behavior: "smooth" }); // clear of the floating button on phones
  };
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (button.disabled) return;
    const data = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, String(v).trim()]));
    if (!data.name || data.phone.replace(/\D/g, "").length < 7) {
      say("Please add your name and phone number.", "err");
      document.getElementById(data.name ? "phone" : "name").focus();
      return;
    }
    if (data.email && !document.getElementById("email").checkValidity()) {
      say("Please check your email address.", "err");
      document.getElementById("email").focus();
      return;
    }
    button.disabled = true;
    button.textContent = "Sending…";
    say("", "");
    const stop = new AbortController();
    const timer = setTimeout(() => stop.abort(), 25000);
    try {
      const res = await fetch(ESTIMATE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        signal: stop.signal,
      });
      if (!res.ok) {
        const { error } = await res.json().catch(() => ({}));
        throw new Error(res.status === 400 && error ? error : "");
      }
      form.reset();
      say("✓ Thank you! Your request has been received. We'll be in touch soon.", "ok");
    } catch (err) {
      // What they typed stays in the form, so nothing is lost.
      const why = /^Please/.test(err.message) ? err.message : "Sorry, your request didn't go through.";
      say(`${why} You can also call or text us at (443) 983-6317.`, "err");
    } finally {
      clearTimeout(timer);
      button.disabled = false;
      button.textContent = label;
    }
  });
}
