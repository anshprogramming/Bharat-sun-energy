const form = document.getElementById("leadForm");
const statusEl = document.getElementById("formStatus");
const submitBtn = document.getElementById("submitBtn");

function showStatus(message, type) {
  statusEl.textContent = message;
  statusEl.className = "status " + type;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  statusEl.textContent = "";

  const name = document.getElementById("fullName").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const email = document.getElementById("email").value.trim().toLowerCase();
  const location = document.getElementById("location").value.trim();
  const consent = document.getElementById("consent").checked;
  const endpoint = window.BHARAT_SUN_CONFIG?.GOOGLE_SCRIPT_URL;

  if (!/^[6-9]\d{9}$/.test(phone)) return showStatus("Please enter a valid 10-digit Indian mobile number.", "error");
  if (!/^[^\s@]+@gmail\.com$/.test(email)) return showStatus("Please enter a valid Gmail address ending in @gmail.com.", "error");
  if (!consent) return showStatus("Please provide consent before submitting.", "error");
  if (!endpoint || !endpoint.startsWith("https://script.google.com/macros/s/")) {
    return showStatus("Demo mode: connect the Google Sheets Apps Script URL in config.js before collecting real leads.", "error");
  }

  submitBtn.disabled = true;
  submitBtn.textContent = "Submitting…";
  const payload = new URLSearchParams({
    name, phone, email, location,
    source: "Bharat Sun website landing page",
    consent: "Yes",
    page: window.location.href
  });

  try {
    // Apps Script web apps commonly require no-cors because their ContentService
    // response redirects across Google domains. The browser cannot read that response.
    await fetch(endpoint, { method: "POST", mode: "no-cors", body: payload });
    form.reset();
    showStatus("Your enquiry has been sent. Thank you! Our team can contact you soon.", "success");
  } catch (error) {
    showStatus("We couldn't send your enquiry. Please call 94114 29147 or try again.", "error");
  } finally {
    submitBtn.disabled = false;
    submitBtn.innerHTML = 'Submit Enquiry <span>→</span>';
  }
});
