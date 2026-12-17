(() => {
  "use strict";
  const config = window.MEMORIAL_CONFIG || {};
  function httpsLink(value) {
    if (typeof value !== "string" || !value.trim()) return null;
    try { const url = new URL(value); return url.protocol === "https:" ? url.href : null; }
    catch { return null; }
  }
  document.querySelectorAll("[data-link]").forEach((link) => {
    const key = link.dataset.link;
    if (key === "achForm" || key === "wireForm") {
      link.href = `request.html?method=${key === "achForm" ? "ach" : "wire"}`;
      link.removeAttribute("aria-disabled");
      const status = document.querySelector(`[data-status="${key}"]`);
      if (status) status.textContent = "Request instructions using your email and phone number.";
      return;
    }
    let href = httpsLink(config[key]);
    if (key === "contact") {
      const email = typeof config.contactEmail === "string" ? config.contactEmail.trim() : "";
      href = /^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(email) ? `mailto:${email}` : null;
    }
    if (!href) return;
    link.href = href;
    link.removeAttribute("aria-disabled");
    if (key !== "contact") { link.target = "_blank"; link.rel = "noopener noreferrer"; link.setAttribute("aria-label", `${link.textContent.replace("↗", "").trim()} (opens in a new tab)`); }
    const status = document.querySelector(`[data-status="${key}"]`);
    if (status) {
      status.hidden = true;
    }
  });
  if (config.checkInstructionsApproved === true && typeof config.checkPayee === "string" && config.checkPayee.trim()) {
    document.getElementById("check-payee").textContent = config.checkPayee.trim();
    document.getElementById("check-pending").hidden = true;
    document.getElementById("check-approved").hidden = false;
  }
})();
