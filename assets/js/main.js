document.addEventListener("DOMContentLoaded", function () {
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  var observer = null;
  if ("IntersectionObserver" in window) {
    observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) entry.target.classList.add("revealed");
      });
    }, { threshold: 0.08 });
    document.querySelectorAll(".reveal").forEach(function (el) { observer.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("revealed"); });
  }
  var form = document.getElementById("contact-form");
  if (form) {
    var statusEl = document.getElementById("form-status");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.querySelector("[name='name']");
      var email = form.querySelector("[name='email']");
      var message = form.querySelector("[name='message']");
      var phone = form.querySelector("[name='phone']");
      var errors = [];
      if (!name.value.trim()) errors.push("Please enter your name.");
      var emailVal = email.value.trim();
      var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);
      if (!emailOk) errors.push("Please enter a valid email.");
      if (!message.value.trim()) errors.push("Please add a short message.");
      if (errors.length) {
        if (statusEl) { statusEl.textContent = errors.join(" "); statusEl.className = "error"; }
        return;
      }
      var subject = encodeURIComponent("New Inquiry from " + name.value.trim());
      var body = encodeURIComponent(
        "Name: " + name.value.trim() + "\n" +
        "Email: " + emailVal + "\n" +
        "Phone: " + (phone.value.trim() || "N/A") + "\n\n" +
        "Message:\n" + message.value.trim()
      );
      var mailto = "mailto:info@topcleaning24-hannover.de?subject=" + subject + "&body=" + body;
      window.location.href = mailto;
      if (statusEl) { statusEl.textContent = "Opening email client..."; statusEl.className = "success"; }
      form.reset();
    });
  }

  // Contact split: welcome panel -> form reveal
  var splitCard = document.querySelector(".contact-split__card");
  if (splitCard) {
    var openBtn = splitCard.querySelector("[data-contact-split-open]");
    var closeBtn = splitCard.querySelector("[data-contact-split-close]");

    var setOpen = function (open) {
      splitCard.classList.toggle("is-open", open);
      if (openBtn) openBtn.setAttribute("aria-expanded", open ? "true" : "false");
    };

    if (openBtn) {
      openBtn.addEventListener("click", function () {
        setOpen(true);
        var nameInput = splitCard.querySelector("#name");
        if (nameInput) window.setTimeout(function () { nameInput.focus(); }, 250);
      });
    }

    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        setOpen(false);
        if (openBtn) openBtn.focus();
      });
    }

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setOpen(false);
    });
  }
});
// Ah-Js (guarded to avoid breaking pages where these elements don't exist)
const container = document.querySelector(".container");
const registerBtn = document.querySelector(".register-btn");
const loginBtn = document.querySelector(".login-btn");

if (container && registerBtn && loginBtn) {
  registerBtn.addEventListener("click", () => {
    container.classList.add("active");
  });

  loginBtn.addEventListener("click", () => {
    container.classList.remove("active");
  });
}
