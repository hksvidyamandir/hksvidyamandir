/**
 * HKS Vidyamandir — Unified Google Sheets + Drive CV Receiver (POST)
 * Captures ALL 4 website forms + UTMs, GCLID, FBCLID, IP Address, Device, Browser, OS, Referrer & URLs.
 *
 * Tabs created automatically inside your Google Sheet:
 *   1. "Enquiries"              -> EnquiryForm (/admissions#enquire, /contact)
 *   2. "Hero Leads"             -> HeroEnquiryCard (page heroes site-wide)
 *   3. "Admission Applications" -> AdmissionKitForm (/application-form)
 *   4. "Careers"                -> CareerApplicationForm (/careers + Google Drive CV upload)
 *
 * Quick Setup:
 *   1. Open your Google Sheet -> Extensions -> Apps Script -> paste this entire file -> Save.
 *   2. (Optional) Select "setupAllSheetHeaders" in the top toolbar and click Run once to create all 4 tabs immediately.
 *   3. Click Deploy -> New deployment -> Web app -> Execute as: Me -> Who has access: Anyone -> Deploy.
 *   4. Copy the Web App URL into VITE_GOOGLE_SHEETS_WEBHOOK_URL (.env.local & Vercel Environment Variables).
 */

const CONFIG = {
  // Leave blank ("") if you opened Extensions -> Apps Script from inside your Google Sheet.
  // Otherwise paste your Google Spreadsheet ID here.
  SPREADSHEET_ID: "",

  // Google Drive folder name where Career CVs (PDF/DOC/DOCX) are automatically stored.
  CV_FOLDER_NAME: "HKS Vidyamandir Career CVs",

  // Optional: email address to receive instant alerts on every submission (leave blank to disable).
  NOTIFY_EMAIL: "",

  // Optional: shared secret matching VITE_GOOGLE_SHEETS_SECRET (leave blank if unused).
  SHARED_SECRET: "",
};

const TRACKING_HEADERS = [
  "UTM Source",
  "UTM Medium",
  "UTM Campaign",
  "UTM Term",
  "UTM Content",
  "GCLID",
  "FBCLID",
  "IP Address",
  "Device",
  "Browser",
  "OS",
  "Referrer",
  "Landing URL",
  "Page URL",
  "Screen",
  "Timezone",
  "Language",
  "User Agent",
];

const SHEET_SCHEMAS = {
  enquiry: {
    tabName: "Enquiries",
    headers: [
      "Submitted At (IST)",
      "Reference ID",
      "Form Title",
      "Visit Type",
      "Parent / Guardian Name",
      "Phone / WhatsApp",
      "Student Name",
      "Grade Applying For",
      "Message",
    ].concat(TRACKING_HEADERS),
  },
  hero_enquiry: {
    tabName: "Hero Leads",
    headers: [
      "Submitted At (IST)",
      "Reference ID",
      "Page Context",
      "Request Type",
      "Parent / Guardian Name",
      "Phone / WhatsApp",
      "Student Name",
      "Grade Applying For",
      "Notes",
    ].concat(TRACKING_HEADERS),
  },
  admission_kit: {
    tabName: "Admission Applications",
    headers: [
      "Submitted At (IST)",
      "Reference ID",
      "Academic Year",
      "Entry Class",
      "Learner Full Name",
      "Gender",
      "DOB",
      "Age on 1 June",
      "Mother Name",
      "Mother Mobile",
      "Mother Email",
      "Father Name",
      "Father Mobile",
      "Father Email",
      "Permanent Address",
      "Previous School",
      "Second Language",
      "Transport Required",
      "Signed By",
      "Full Application JSON",
    ].concat(TRACKING_HEADERS),
  },
  career: {
    tabName: "Careers",
    headers: [
      "Submitted At (IST)",
      "Reference ID",
      "Role Applying For",
      "Full Name",
      "Email",
      "Phone / WhatsApp",
      "Total Experience",
      "Highest Qualification",
      "Current City",
      "Notice Period",
      "LinkedIn / Portfolio",
      "Cover Note",
      "CV File Name",
      "CV Drive Link",
    ].concat(TRACKING_HEADERS),
  },
};

/**
 * Optional one-click helper: run this once from the Apps Script toolbar
 * to create and format all 4 tabs and headers immediately.
 */
function setupAllSheetHeaders() {
  const ss = getSpreadsheet_();
  Object.keys(SHEET_SCHEMAS).forEach(function (key) {
    const schema = SHEET_SCHEMAS[key];
    getOrCreateSheet_(ss, schema.tabName, schema.headers);
  });
}

/**
 * Health check endpoint (GET) so you can open the Web App URL in a browser to verify deployment.
 */
function doGet() {
  return jsonResponse({
    ok: true,
    service: "HKS Vidyamandir Forms & Attribution Receiver",
    sheets: Object.keys(SHEET_SCHEMAS).map(function (k) {
      return SHEET_SCHEMAS[k].tabName;
    }),
  });
}

/**
 * Main POST handler receiving JSON (sent as text/plain;charset=utf-8 to avoid CORS preflight)
 * or standard form-encoded POST parameters.
 */
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(30000);
    const payload = parsePayload_(e);

    if (CONFIG.SHARED_SECRET && payload.secret !== CONFIG.SHARED_SECRET) {
      return jsonResponse({ ok: false, error: "Unauthorized secret" });
    }

    const formType = String(payload.formType || "").trim();
    const schema = SHEET_SCHEMAS[formType];
    if (!schema) {
      return jsonResponse({ ok: false, error: "Unknown formType: " + formType });
    }

    const ss = getSpreadsheet_();
    const sheet = getOrCreateSheet_(ss, schema.tabName, schema.headers);
    const timestamp = Utilities.formatDate(new Date(), "Asia/Kolkata", "yyyy-MM-dd HH:mm:ss");
    const data = payload.data || {};
    const meta = payload.meta || {};
    const refId = String(payload.refId || "");
    const pageUrl = str_(meta.pageUrl || payload.pageUrl);

    const trackingValues = [
      str_(meta.utm_source),
      str_(meta.utm_medium),
      str_(meta.utm_campaign),
      str_(meta.utm_term),
      str_(meta.utm_content),
      str_(meta.gclid),
      str_(meta.fbclid),
      str_(meta.ipAddress),
      str_(meta.deviceType),
      str_(meta.browser),
      str_(meta.os),
      str_(meta.referrer),
      str_(meta.landingUrl),
      pageUrl,
      str_(meta.screenResolution),
      str_(meta.timezone),
      str_(meta.language),
      str_(meta.userAgent),
    ];

    let cvUrl = "";
    let formValues = [];

    if (formType === "enquiry") {
      formValues = [
        timestamp,
        refId,
        str_(data.formTitle),
        str_(data.visit),
        str_(data.parent),
        str_(data.phone),
        str_(data.student),
        str_(data.grade),
        str_(data.message),
      ];
    } else if (formType === "hero_enquiry") {
      formValues = [
        timestamp,
        refId,
        str_(data.context),
        str_(data.goal),
        str_(data.parent),
        str_(data.phone),
        str_(data.student),
        str_(data.grade),
        str_(data.notes),
      ];
    } else if (formType === "admission_kit") {
      formValues = [
        timestamp,
        refId,
        str_(data.enrollmentYear),
        str_(data.entryClass),
        str_(data.fullName),
        str_(data.gender),
        str_(data.dob),
        str_(data.ageJune1),
        str_(data.motherName),
        str_(data.motherMobile),
        str_(data.motherEmail),
        str_(data.fatherName),
        str_(data.fatherMobile),
        str_(data.fatherEmail),
        str_(data.permanentAddress),
        str_(data.prevSchoolName),
        str_(data.secondLanguage),
        str_(data.transportRequired),
        str_(data.parentSignName),
        JSON.stringify(data.raw || data),
      ];
    } else if (formType === "career") {
      if (data.cvBase64 && data.cvName) {
        cvUrl = saveCvToDrive_(
          String(data.cvName),
          String(data.cvMimeType || "application/pdf"),
          String(data.cvBase64),
          refId,
          str_(data.fullName)
        );
      }

      formValues = [
        timestamp,
        refId,
        str_(data.role),
        str_(data.fullName),
        str_(data.email),
        str_(data.phone),
        str_(data.experience),
        str_(data.qualification),
        str_(data.city),
        str_(data.noticePeriod),
        str_(data.portfolioUrl),
        str_(data.coverNote),
        str_(data.cvName),
        cvUrl,
      ];
    }

    const row = formValues.concat(trackingValues);
    sheet.appendRow(row);
    const appendedRow = sheet.getLastRow();

    if (CONFIG.NOTIFY_EMAIL) {
      sendNotificationEmail_(schema.tabName, refId, data, meta, cvUrl);
    }

    return jsonResponse({
      ok: true,
      sheet: schema.tabName,
      row: appendedRow,
      refId: refId,
      cvUrl: cvUrl || undefined,
    });
  } catch (err) {
    return jsonResponse({
      ok: false,
      error: err && err.message ? err.message : String(err),
    });
  } finally {
    try {
      lock.releaseLock();
    } catch (_) {
      // ignore if lock was not acquired
    }
  }
}

function parsePayload_(e) {
  if (e && e.postData && e.postData.contents) {
    try {
      return JSON.parse(e.postData.contents);
    } catch (_) {
      // Fallback to form parameters below
    }
  }
  if (e && e.parameter) {
    if (e.parameter.payload) {
      return JSON.parse(e.parameter.payload);
    }
    return {
      formType: e.parameter.formType || "enquiry",
      refId: e.parameter.refId || "",
      pageUrl: e.parameter.pageUrl || "",
      meta: e.parameter,
      data: e.parameter,
    };
  }
  throw new Error("Empty POST payload");
}

function getSpreadsheet_() {
  if (CONFIG.SPREADSHEET_ID) {
    return SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID);
  }
  const active = SpreadsheetApp.getActiveSpreadsheet();
  if (!active) {
    throw new Error(
      "No active spreadsheet found. Either bind this script to a Google Sheet or set CONFIG.SPREADSHEET_ID."
    );
  }
  return active;
}

function getOrCreateSheet_(ss, tabName, headers) {
  let sheet = ss.getSheetByName(tabName);
  if (!sheet) {
    sheet = ss.insertSheet(tabName);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    const headerRange = sheet.getRange(1, 1, 1, headers.length);
    headerRange.setFontWeight("bold");
    headerRange.setBackground("#182461");
    headerRange.setFontColor("#ffffff");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function saveCvToDrive_(fileName, mimeType, base64Data, refId, applicantName) {
  const folder = getOrCreateCvFolder_(CONFIG.CV_FOLDER_NAME);
  const bytes = Utilities.base64Decode(base64Data);
  const safeApplicant = applicantName ? applicantName.replace(/[^a-zA-Z0-9_-]+/g, "_") + "_" : "";
  const safeName = (refId ? refId + "_" : "") + safeApplicant + fileName;
  const blob = Utilities.newBlob(bytes, mimeType, safeName);
  const file = folder.createFile(blob);
  file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  return file.getUrl();
}

function getOrCreateCvFolder_(folderName) {
  const existing = DriveApp.getFoldersByName(folderName);
  if (existing.hasNext()) {
    return existing.next();
  }
  return DriveApp.createFolder(folderName);
}

function sendNotificationEmail_(tabName, refId, data, meta, cvUrl) {
  const subject = "[HKS Vidyamandir] New " + tabName + " submission" + (refId ? " (" + refId + ")" : "");
  const lines = [
    "New form submission received on HKS Vidyamandir website.",
    "Sheet Tab: " + tabName,
    refId ? "Reference ID: " + refId : "",
    cvUrl ? "Uploaded CV: " + cvUrl : "",
    meta && meta.utm_source ? "UTM Source / Campaign: " + meta.utm_source + " / " + (meta.utm_campaign || "-") : "",
    meta && meta.ipAddress ? "IP Address: " + meta.ipAddress : "",
    "",
    "Form Details:",
    JSON.stringify(
      Object.assign({}, data, { cvBase64: data.cvBase64 ? "[attached in Drive]" : undefined }),
      null,
      2
    ),
  ].filter(Boolean);
  MailApp.sendEmail(CONFIG.NOTIFY_EMAIL, subject, lines.join("\n"));
}

function str_(value) {
  if (value === null || value === undefined) return "";
  if (Array.isArray(value)) return value.join(", ");
  return String(value).trim();
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
