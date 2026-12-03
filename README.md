# Bharat Sun Energy Solution website
Updated responsive landing page with customer lead form and Google Sheets Apps Script integration.

## Contacts displayed
- 7906829803
- 9411603040
- 9411429147

## Connect Google Sheets
1. Create a Google Sheet.
2. Extensions → Apps Script; paste `google-apps-script/Code.gs`.
3. Save, run `setupSheet()` once and authorize.
4. Deploy → New deployment → Web app; Execute as Me; access Anyone.
5. Copy the `/exec` URL into `config.js` as `GOOGLE_SCRIPT_URL`.
6. Redeploy this website after saving `config.js`.

## Free hosting
Deploy the extracted project folder using Netlify Drop: https://app.netlify.com/drop
Test a form submission and verify a new row appears in the Sheet before sharing the public link.

The browser uses `no-cors` for the Apps Script POST, so its success message cannot verify Google's response. Always check the Sheet. Restrict Sheet sharing and consider CAPTCHA/rate limiting before advertising. Confirm all business details and image usage rights before launch.
