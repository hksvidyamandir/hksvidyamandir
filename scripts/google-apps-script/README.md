# Google Sheets Integration Setup (POST via Apps Script + UTMs & IP Tracking)

All 4 forms on the HKS Vidyamandir website POST directly to one Google Apps Script Web App URL and log into separate tabs inside your Google Sheet—including **UTMs (`utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`), `GCLID`, `FBCLID`, IP Address, Device, Browser, OS, Referrer, Landing URL, Page URL, Screen, Timezone, Language, and User Agent**.

## Quick Setup (2 minutes)
1. Open your Google Sheet → **Extensions → Apps Script**.
2. Paste the full contents of [`Code.gs`](./Code.gs) and click **Save**.
3. *(One-click tabs)* Select `setupAllSheetHeaders` in the top toolbar and click **Run** once to auto-create and style all 4 tabs (`Enquiries`, `Hero Leads`, `Admission Applications`, `Careers`).
4. Click **Deploy → New deployment → Web app**:
   - **Execute as**: `Me`
   - **Who has access**: `Anyone`
5. Copy the Web App URL (`https://script.google.com/macros/s/.../exec`) into:
   - **Vercel**: *Project Settings → Environment Variables* → `VITE_GOOGLE_SHEETS_WEBHOOK_URL`
   - **Local**: `.env.local` → `VITE_GOOGLE_SHEETS_WEBHOOK_URL=...`

## Copy-Paste Row 1 Headers (Tab-Separated)

> Tip: You don't even have to paste headers manually if you run `setupAllSheetHeaders()` in Apps Script (or on the first form submit)—both auto-create and style Row 1!

### Tab 1: `Enquiries`
```tsv
Submitted At (IST)	Reference ID	Form Title	Visit Type	Parent / Guardian Name	Phone / WhatsApp	Student Name	Grade Applying For	Message	UTM Source	UTM Medium	UTM Campaign	UTM Term	UTM Content	GCLID	FBCLID	IP Address	Device	Browser	OS	Referrer	Landing URL	Page URL	Screen	Timezone	Language	User Agent
```

### Tab 2: `Hero Leads`
```tsv
Submitted At (IST)	Reference ID	Page Context	Request Type	Parent / Guardian Name	Phone / WhatsApp	Student Name	Grade Applying For	Notes	UTM Source	UTM Medium	UTM Campaign	UTM Term	UTM Content	GCLID	FBCLID	IP Address	Device	Browser	OS	Referrer	Landing URL	Page URL	Screen	Timezone	Language	User Agent
```

### Tab 3: `Admission Applications`
```tsv
Submitted At (IST)	Reference ID	Academic Year	Entry Class	Learner Full Name	Gender	DOB	Age on 1 June	Mother Name	Mother Mobile	Mother Email	Father Name	Father Mobile	Father Email	Permanent Address	Previous School	Second Language	Transport Required	Signed By	Full Application JSON	UTM Source	UTM Medium	UTM Campaign	UTM Term	UTM Content	GCLID	FBCLID	IP Address	Device	Browser	OS	Referrer	Landing URL	Page URL	Screen	Timezone	Language	User Agent
```

### Tab 4: `Careers`
```tsv
Submitted At (IST)	Reference ID	Role Applying For	Full Name	Email	Phone / WhatsApp	Total Experience	Highest Qualification	Current City	Notice Period	LinkedIn / Portfolio	Cover Note	CV File Name	CV Drive Link	UTM Source	UTM Medium	UTM Campaign	UTM Term	UTM Content	GCLID	FBCLID	IP Address	Device	Browser	OS	Referrer	Landing URL	Page URL	Screen	Timezone	Language	User Agent
```
