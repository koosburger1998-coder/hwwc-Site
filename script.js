const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
    primaryNav.classList.toggle("is-open", !isExpanded);
  });

  primaryNav.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      primaryNav.classList.remove("is-open");
    }
  });
}

document.querySelectorAll("[data-open-dialog]").forEach((button) => {
  button.addEventListener("click", () => {
    const dialogId = button.getAttribute("data-open-dialog");
    const dialog = dialogId ? document.getElementById(dialogId) : null;
    if (dialog instanceof HTMLDialogElement) {
      dialog.showModal();
    }
  });
});

document.querySelectorAll("[data-close-dialog]").forEach((button) => {
  button.addEventListener("click", () => {
    const dialog = button.closest("dialog");
    if (dialog instanceof HTMLDialogElement) {
      dialog.close();
    }
  });
});

document.querySelectorAll("[data-quote-form]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const name = formData.get("name").trim();
    const phone = formData.get("phone").trim();
    const email = formData.get("email");
    const area = formData.get("area").trim();
    const service = formData.get("service");
    const details = formData.get("message").trim();
    const message =
      `*NEW QUOTE REQUEST - HWWC WEBSITE*\n\n` +
      `*Name:* ${name}\n` +
      `*Phone:* ${phone}\n` +
      (email && email.trim() ? `*Email:* ${email.trim()}\n` : "") +
      `*Area:* ${area}\n` +
      `*Service:* ${service}\n` +
      (details ? `*Details:* ${details}\n` : "") +
      `\n_Sent from hwwc.basespan.co.za_`;
    const status = form.querySelector(".form-status");

    if (status) {
      status.textContent = "Opening WhatsApp with your quote request...";
    }

    const whatsappURL = `https://wa.me/27848659075?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  });
});

const year = document.querySelector("#current-year");
if (year) {
  year.textContent = String(new Date().getFullYear());
}
