# Bharat Sun Energy Solution — Lead Generation Website

A static, mobile-friendly landing page with a lead form and Google Sheets integration.

## Files
- `index.html` — landing page
- `styles.css` — responsive styling
- `script.js` — validation and form submission
- `config.js` — paste your Google Apps Script Web App URL here
- `google-apps-script/Code.gs` — backend that appends leads to a Google Sheet
- `assets/solar-banner.png` — supplied solar advertisement image (if available)

## Part A — Set up Google Sheets (free)
1. Sign in to the Google account that should own the lead sheet.
2. Create a new Google Sheet named `Bharat Sun Solar Leads`.
3. In that sheet, select **Extensions → Apps Script**.
4. Replace the editor contents with `google-apps-script/Code.gs` and Save.
5. Select `setupSheet` from the function dropdown and click Run. Approve the requested spreadsheet access.
6. Select **Deploy → New deployment → Web app**.
7. Set **Execute as: Me** and **Who has access: Anyone**, then Deploy.
8. Copy the Web app URL ending in `/exec`.
9. Open `config.js` and paste the URL into `GOOGLE_SCRIPT_URL`, keeping the quotes.
10. Save the file.

Anyone who has the endpoint URL can submit a lead to the sheet. Keep the URL out of public posts where possible, protect the sheet, and do not share the sheet publicly. Consider adding rate limiting or CAPTCHA before a high-volume campaign.

## Part B — Publish free with Netlify
1. Go to https://app.netlify.com/ and create/sign in to a free account.
2. In Netlify, choose **Add new site → Deploy manually** (wording may vary).
3. Drag the entire project folder contents (the folder containing `index.html`) into the deploy area, or upload a ZIP if the interface offers it.
4. Netlify will provide a public `https://...netlify.app` link.
5. Open the link on a phone and submit a test lead. Confirm the row appears in Google Sheets before sharing the link with the client.

## Important testing note
The browser sends the form to Apps Script using `no-cors`. This is a common workaround for Apps Script cross-origin redirects, but the browser cannot inspect Google's response. The success message means the browser handed off the request; it is not proof that the row was saved. Always verify a test submission in the Sheet before launching ads.

## Before running ads
- Confirm the company has permission to use all photos, logos, and claims.
- Verify any subsidy, savings, price, or government-scheme claims before publishing.
- Add a privacy notice and the company's data-retention/contact process.
- Limit Sheet access to authorized staff.
- Do not collect passwords, OTPs, or payment details.
- Use a test row and delete it after verifying the workflow.
