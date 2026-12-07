# Blossam Dental Care — Website Guide

A calm, editorial healthcare website for **Blossam Dental Care** (Sikandra, Agra), covering Dental Care, Kids Dentistry, and Skin & Hair consultations.

---

## 1. Editing Clinic Content (`/src/data/site.ts`)

All editable business content lives in **`/src/data/site.ts`**:

- **Clinic timings (`SITE.hours.schedule`)**: Currently defaults to `is24Hours: true` to match the Google listing. Update `open`, `close`, `is24Hours`, and `displayHours` once real consultation hours are confirmed. Updating this object automatically updates:
  - Top utility bar today's hours
  - Hero live status card
  - Booking form time-slot dropdown
  - Location hours table
  - JSON-LD `openingHoursSpecification`
- **Treatments & fees (`SITE.treatments`)**: Every treatment card is marked placeholder (`isPlaceholder: true`). Confirm treatment names, descriptions, durations, and consultation fees before removing the placeholder notes.
- **Doctors (`SITE.doctors`)**: Confirm `Dr. Garima`'s qualification, experience, and State Dental Council registration number, and confirm the name and details for `Skin and Aesthetics Specialist`.
- **Clinic photography (`SITE.mediaPlaceholders` and `SITE.doctors[].imageSrc`)**: Add local or hosted image paths when clinic photography is ready. The `ImagePlaceholder` component switches cleanly to lazy-loaded `<img>` tags once `src` is provided.
- **Before/After photos (`SITE.compliance.showBeforeAfterGallery`)**: Kept `false` by default. Enable only if permitted under Dental Council / medical advertising guidelines and with written patient consent.
- **Reviews (`SITE.reviews`)**: Confirm reviewer display permission for reviews currently labelled `"Google Reviewer"` and replace `SITE.clinic.googleReviewsUrl` with your direct Google Business Profile review URL.

---

## 2. Setting Up the Booking Webhook (Google Sheets via Apps Script)

1. Create a Google Sheet with columns:
   `SubmittedAt | Name | Phone | ServiceLine | Treatment | PreferredDate | PreferredSlot | PatientType | Message`
2. Open **Extensions → Apps Script** and paste:
   ```javascript
   function doPost(e) {
     var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
     var data = JSON.parse(e.postData.contents);
     sheet.appendRow([
       data.submittedAt,
       data.name,
       data.phone,
       data.serviceLine,
       data.treatment,
       data.preferredDate,
       data.preferredSlot,
       data.patientType,
       data.message
     ]);
     return ContentService.createTextOutput(JSON.stringify({ ok: true }))
       .setMimeType(ContentService.MimeType.JSON);
   }
   ```
3. Click **Deploy → New deployment → Web app** (Execute as **Me**, Who has access: **Anyone**).
4. Paste the Web App URL into `SITE.integrations.bookingWebhookUrl` in `/src/data/site.ts`.

---

## 3. Optional Gemini Enhancement for Smile & Skin Guide

- The interactive **Smile and Skin Guide** (`05`) runs locally and deterministically in `/src/lib/guide.ts` with zero external dependencies required.
- If `GEMINI_API_KEY` is configured in the server environment (`.env` or AI Studio Secrets), `server.ts` exposes `POST /api/guide` using `@google/genai` (`gemini-4-hydrogen`) to gently phrase the non-diagnostic preview.
- On any network timeout, static hosting deployment, or missing key, the client silently falls back to `/src/lib/guide.ts` so visitors never see an error.

---

## 4. Development & Deployment

```bash
# Local full-stack development (Express + Vite on port 3000)
npm run dev

# Type-check and production client build (outputs to dist/)
npm run lint
npm run build
```

### Deploying to Netlify or Vercel (Static)
- **Build command**: `npm run build`
- **Publish / Output directory**: `dist`
- Because `/src/lib/guide.ts` handles the Smile & Skin Guide locally on fallback and appointment requests submit directly via WhatsApp + optional Google Apps Script webhook, the built `dist/` bundle works as a fully static site on Netlify or Vercel as well as a Node server (`npm start`) when `GEMINI_API_KEY` server enhancement is desired.
