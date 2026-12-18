(() => {
  "use strict";
  const config = window.MEMORIAL_CONFIG?.emailjs || {};
  const form = document.getElementById("instruction-form");
  const method = document.getElementById("transfer-method");
  const email = document.getElementById("requester-email");
  const phone = document.getElementById("requester-phone");
  const button = document.getElementById("request-submit");
  const status = document.getElementById("request-status");
  const methods = { ach: "ACH Bank Transfer", wire: "Wire Transfer", check: "Mail a Check" };
  const selected = new URLSearchParams(window.location.search).get("method");
  method.value = Object.hasOwn(methods, selected) ? methods[selected] : "";
  const ready = config.enabled === true && [config.publicKey, config.serviceId, config.templateId].every(value => typeof value === "string" && value.trim());
  button.disabled = !ready;
  status.textContent = ready ? "" : "Online instruction requests are not available yet. Please check back soon.";
  let submitting = false;
  let sent = false;
  phone.addEventListener("input", () => phone.setCustomValidity(""));
  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (!ready || submitting || sent) return;
    if (document.getElementById("website").value) return;
    email.value = email.value.trim();
    phone.value = phone.value.trim();
    const digits = phone.value.replace(/\D/g, "");
    phone.setCustomValidity(/^[+\d\s().-]+$/.test(phone.value) && digits.length >= 7 && digits.length <= 15 ? "" : "Enter a phone number with 7–15 digits, including your country or area code.");
    if (!form.reportValidity() || !Object.values(methods).includes(method.value)) return;
    submitting = true;
    button.disabled = true;
    button.textContent = "Sending request…";
    form.setAttribute("aria-busy", "true");
    status.textContent = "Sending your request…";
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          service_id: config.serviceId,
          template_id: config.templateId,
          user_id: config.publicKey,
          template_params: {
            transfer_method: method.value,
            requester_email: email.value,
            requester_phone: phone.value
          }
        })
      });
      if (!response.ok) {
        const error = new Error("Request rejected");
        error.status = response.status;
        throw error;
      }
      sent = true;
      form.reset();
      status.textContent = "Thank you. Your request has been sent. The fund’s designated contact will follow up with contribution instructions.";
      button.textContent = "Request sent";
    } catch (error) {
      status.textContent = error.status === 429
        ? "Requests are temporarily limited. Please wait a minute before trying again."
        : error.name === "AbortError" || error instanceof TypeError
          ? "We could not confirm whether your request was sent. Please wait before trying again to avoid a duplicate request."
          : "Your request could not be sent. Please try again later.";
      button.disabled = false;
      button.textContent = "Try Again";
    } finally {
      clearTimeout(timeout);
      submitting = false;
      form.removeAttribute("aria-busy");
    }
    if (sent) document.getElementById("request-success").showModal();
  });
})();
