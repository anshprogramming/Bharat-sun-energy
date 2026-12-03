const form = document.getElementById("leadForm"),
  statusEl = document.getElementById("formStatus"),
  submitBtn = document.getElementById("submitBtn");
function showStatus(m, t) {
  statusEl.textContent = m;
  statusEl.className = "status " + t;
}
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = document.getElementById("fullName").value.trim(),
    phone = document.getElementById("phone").value.trim(),
    email = document.getElementById("email").value.trim().toLowerCase(),
    location = document.getElementById("location").value.trim(),
    consent = document.getElementById("consent").checked,
    endpoint = window.BHARAT_SUN_CONFIG?.GOOGLE_SCRIPT_URL;
  if (!/^[6-9]\\d{9}$/.test(phone))
    return showStatus(
      "Please enter a valid 10-digit Indian mobile number.",
      "error",
    );
  if (!/^[^\\s@]+@gmail\\.com$/.test(email))
    return showStatus(
      "Please enter a valid Gmail address ending in @gmail.com.",
      "error",
    );
  if (!consent)
    return showStatus("Please provide consent before submitting.", "error");
  if (!endpoint || !endpoint.startsWith("https://script.google.com/macros/s/"))
    return showStatus(
      "Demo mode: connect the Google Sheets Web App URL in config.js before collecting leads.",
      "error",
    );
  submitBtn.disabled = true;
  submitBtn.textContent = "Submitting…";
  try {
    await fetch(endpoint, {
      method: "POST",
      mode: "no-cors",
      body: new URLSearchParams({
        name,
        phone,
        email,
        location,
        source: "Bharat Sun website landing page",
        consent: "Yes",
        page: window.location.href,
      }),
    });
    form.reset();
    showStatus(
      "Your enquiry has been sent. Thank you! Our team can contact you soon.",
      "success",
    );
  } catch (err) {
    showStatus(
      "We couldn't send your enquiry. Please call our team or try again.",
      "error",
    );
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Request a Callback →";
  }
});
