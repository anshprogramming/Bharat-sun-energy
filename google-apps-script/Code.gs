/**
 * Bharat Sun Energy Solution — Google Sheets lead collector
 *
 * Setup:
 * 1. Create a Google Sheet.
 * 2. Open Extensions > Apps Script.
 * 3. Replace the editor contents with this file and save.
 * 4. Run setupSheet() once and authorize access.
 * 5. Deploy > New deployment > Web app.
 *    Execute as: Me
 *    Who has access: Anyone
 * 6. Copy the Web app URL ending in /exec into website/config.js.
 *
 * Protect the sheet: share it only with staff who need access.
 */

const SHEET_NAME = "Leads";

function setupSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "Timestamp", "Name", "Phone", "Gmail", "Location",
      "Source", "Consent", "Landing Page"
    ]);
    sheet.setFrozenRows(1);
  }
}

function doPost(e) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      setupSheet();
      sheet = ss.getSheetByName(SHEET_NAME);
    }

    const p = (e && e.parameter) ? e.parameter : {};
    const name = clean_(p.name, 100);
    const phone = clean_(p.phone, 10);
    const email = clean_(p.email, 150).toLowerCase();
    const location = clean_(p.location, 200);
    const consent = clean_(p.consent, 10);

    if (!name || !/^[6-9]\d{9}$/.test(phone) ||
        !/^[^\s@]+@gmail\.com$/.test(email) ||
        !location || consent !== "Yes") {
      return json_({ ok: false, message: "Invalid or incomplete lead." });
    }

    // Prevent spreadsheet formula injection in user-submitted text.
    const safe = [name, phone, email, location].map(v =>
      /^[=+\-@]/.test(v) ? "'" + v : v
    );

    sheet.appendRow([
      new Date(), safe[0], safe[1], safe[2], safe[3],
      clean_(p.source, 100), "Yes", clean_(p.page, 500)
    ]);

    return json_({ ok: true, message: "Lead saved." });
  } catch (err) {
    return json_({ ok: false, message: "Server error." });
  }
}

function doGet() {
  return json_({ ok: true, service: "Bharat Sun lead collector is running." });
}

function clean_(value, maxLength) {
  return String(value || "").trim().slice(0, maxLength);
}

function json_(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
