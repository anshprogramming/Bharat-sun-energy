const SHEET_NAME = "Leads";
function setupSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) sh = ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) {
    sh.appendRow([
      "Timestamp",
      "Name",
      "Phone",
      "Gmail",
      "Location",
      "Source",
      "Consent",
      "Landing Page",
    ]);
    sh.setFrozenRows(1);
  }
}
function doPost(e) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sh = ss.getSheetByName(SHEET_NAME);
    if (!sh) {
      setupSheet();
      sh = ss.getSheetByName(SHEET_NAME);
    }
    const p = e && e.parameter ? e.parameter : {},
      name = clean(p.name, 100),
      phone = clean(p.phone, 10),
      email = clean(p.email, 150).toLowerCase(),
      loc = clean(p.location, 200);
    if (
      !name ||
      !/^[6-9]\\d{9}$/.test(phone) ||
      !/^[^\\s@]+@gmail\\.com$/.test(email) ||
      !loc ||
      p.consent !== "Yes"
    )
      return out({ ok: false });
    const safe = [name, phone, email, loc].map((v) =>
      /^[=+\\-@]/.test(v) ? "'" + v : v,
    );
    sh.appendRow([
      new Date(),
      ...safe,
      clean(p.source, 100),
      "Yes",
      clean(p.page, 500),
    ]);
    return out({ ok: true });
  } catch (err) {
    return out({ ok: false });
  }
}
function doGet() {
  return out({ ok: true, service: "Bharat Sun lead collector" });
}
function clean(v, n) {
  return String(v || "")
    .trim()
    .slice(0, n);
}
function out(v) {
  return ContentService.createTextOutput(JSON.stringify(v)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
