export type SheetFormType = "enquiry" | "hero_enquiry" | "admission_kit" | "career";

export type TrackingMeta = {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_term: string;
  utm_content: string;
  gclid: string;
  fbclid: string;
  ipAddress: string;
  deviceType: string;
  browser: string;
  os: string;
  referrer: string;
  landingUrl: string;
  pageUrl: string;
  screenResolution: string;
  timezone: string;
  language: string;
  userAgent: string;
};

export type SheetSubmissionPayload = {
  formType: SheetFormType;
  refId: string;
  pageUrl?: string;
  meta?: Partial<TrackingMeta>;
  data: Record<string, unknown>;
};

export type SheetSubmissionResult = {
  ok: boolean;
  skipped?: boolean;
  sheet?: string | undefined;
  row?: number | undefined;
  cvUrl?: string | undefined;
  error?: string | undefined;
};

const ATTRIBUTION_STORAGE_KEY = "hks_attribution_v1";
const IP_STORAGE_KEY = "hks_client_ip_v1";
const LAST_SUBMISSION_STORAGE_KEY = "hks_last_submission_v1";

export type LastSubmissionSummary = {
  formType: SheetFormType;
  refId: string;
  name: string;
  subtitle?: string | undefined;
  whatsappText: string;
  mailtoHref?: string | undefined;
  cvName?: string | undefined;
  cvUrl?: string | undefined;
  details: Array<{ label: string; value: string }>;
};

export function saveLastSubmission(summary: LastSubmissionSummary): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(LAST_SUBMISSION_STORAGE_KEY, JSON.stringify(summary));
  } catch {
    // ignore private-mode storage restrictions
  }
}

export function readLastSubmission(): LastSubmissionSummary | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(LAST_SUBMISSION_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as LastSubmissionSummary) : null;
  } catch {
    return null;
  }
}

type StoredAttribution = {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_term: string;
  utm_content: string;
  gclid: string;
  fbclid: string;
  referrer: string;
  landingUrl: string;
};

let cachedIpPromise: Promise<string> | null = null;

export const DEFAULT_GOOGLE_SHEETS_WEBHOOK_URL =
  "https://script.google.com/macros/s/AKfycbxxCAGBI5XRzooIiVDLOQs1LUmcX5xpXTzcjDVjtYwhU29i69zek0zq9MDbV41zg_a6/exec";

export function getGoogleSheetsWebhookUrl(): string {
  if (import.meta.env.MODE === "test") return "";
  const url = import.meta.env["VITE_GOOGLE_SHEETS_WEBHOOK_URL"];
  if (typeof url === "string" && url.trim()) return url.trim();
  return DEFAULT_GOOGLE_SHEETS_WEBHOOK_URL;
}

function getGoogleSheetsSecret(): string {
  const secret = import.meta.env["VITE_GOOGLE_SHEETS_SECRET"];
  return typeof secret === "string" ? secret.trim() : "";
}

function readStoredAttribution(): Partial<StoredAttribution> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Partial<StoredAttribution>) : {};
  } catch {
    return {};
  }
}

/**
 * Captures UTM parameters, ad click IDs (gclid/fbclid), initial referrer, and landing URL
 * into sessionStorage so attribution persists across SPA route navigation, and pre-warms
 * the visitor IP lookup in the background.
 */
export function captureAttribution(options?: { prefetchIp?: boolean }): StoredAttribution {
  const empty: StoredAttribution = {
    utm_source: "",
    utm_medium: "",
    utm_campaign: "",
    utm_term: "",
    utm_content: "",
    gclid: "",
    fbclid: "",
    referrer: "",
    landingUrl: "",
  };
  if (typeof window === "undefined") return empty;

  const prev = readStoredAttribution();
  const params = new URLSearchParams(window.location.search);

  const incoming: Partial<StoredAttribution> = {
    utm_source: params.get("utm_source")?.trim() ?? "",
    utm_medium: params.get("utm_medium")?.trim() ?? "",
    utm_campaign: params.get("utm_campaign")?.trim() ?? "",
    utm_term: params.get("utm_term")?.trim() ?? "",
    utm_content: params.get("utm_content")?.trim() ?? "",
    gclid: params.get("gclid")?.trim() ?? "",
    fbclid: params.get("fbclid")?.trim() ?? "",
  };

  const hasNewCampaign = Boolean(
    incoming.utm_source ||
      incoming.utm_medium ||
      incoming.utm_campaign ||
      incoming.gclid ||
      incoming.fbclid,
  );

  const merged: StoredAttribution = {
    utm_source: hasNewCampaign ? incoming.utm_source || "" : prev.utm_source || "",
    utm_medium: hasNewCampaign ? incoming.utm_medium || "" : prev.utm_medium || "",
    utm_campaign: hasNewCampaign ? incoming.utm_campaign || "" : prev.utm_campaign || "",
    utm_term: hasNewCampaign ? incoming.utm_term || "" : prev.utm_term || "",
    utm_content: hasNewCampaign ? incoming.utm_content || "" : prev.utm_content || "",
    gclid: incoming.gclid || prev.gclid || "",
    fbclid: incoming.fbclid || prev.fbclid || "",
    referrer: prev.referrer || document.referrer || "",
    landingUrl: prev.landingUrl || window.location.href,
  };

  try {
    window.sessionStorage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(merged));
  } catch {
    // ignore private-mode storage restrictions
  }

  if (options?.prefetchIp !== false) {
    void resolveClientIp();
  }

  return merged;
}

function detectDeviceType(ua: string): string {
  if (/iPad|Tablet|PlayBook|Silk|(android(?!.*mobi))/i.test(ua)) return "Tablet";
  if (/Mobi|Android|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua)) return "Mobile";
  return "Desktop";
}

function detectBrowser(ua: string): string {
  if (/Edg\//i.test(ua)) return "Edge";
  if (/OPR\/|Opera/i.test(ua)) return "Opera";
  if (/Chrome\//i.test(ua) && !/Chromium/i.test(ua)) return "Chrome";
  if (/Safari\//i.test(ua) && !/Chrome|Chromium/i.test(ua)) return "Safari";
  if (/Firefox\//i.test(ua)) return "Firefox";
  return "Other";
}

function detectOS(ua: string): string {
  if (/Android/i.test(ua)) return "Android";
  if (/iPhone|iPad|iPod/i.test(ua)) return "iOS";
  if (/Windows/i.test(ua)) return "Windows";
  if (/Mac OS X|Macintosh/i.test(ua)) return "macOS";
  if (/Linux/i.test(ua)) return "Linux";
  return "Other";
}

/**
 * Resolves the visitor's public IP once per session (cached in sessionStorage).
 * Google Apps Script web apps strip client IP headers, so resolving client-side
 * with a short timeout keeps form submissions instant while still logging IP.
 */
export async function resolveClientIp(timeoutMs = 2500): Promise<string> {
  if (typeof window === "undefined") return "";
  try {
    const cached = window.sessionStorage.getItem(IP_STORAGE_KEY);
    if (cached) return cached;
  } catch {
    // ignore storage errors
  }

  if (cachedIpPromise) return cachedIpPromise;

  cachedIpPromise = (async () => {
    const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
    try {
      const res = await fetch("https://api.ipify.org?format=json", {
        ...(controller ? { signal: controller.signal } : {}),
      });
      if (!res.ok) return "";
      const json = (await res.json()) as { ip?: string };
      const ip = typeof json.ip === "string" ? json.ip.trim() : "";
      if (ip) {
        try {
          window.sessionStorage.setItem(IP_STORAGE_KEY, ip);
        } catch {
          // ignore
        }
      }
      return ip;
    } catch {
      return "";
    } finally {
      if (timer) clearTimeout(timer);
    }
  })();

  const result = await cachedIpPromise;
  if (!result) cachedIpPromise = null;
  return result;
}

export async function collectTrackingMeta(options?: {
  pageUrl?: string;
  skipIpLookup?: boolean;
  overrides?: Partial<TrackingMeta>;
}): Promise<TrackingMeta> {
  const attr = captureAttribution({ prefetchIp: false });
  const ua = typeof navigator !== "undefined" ? navigator.userAgent : "";
  const ipAddress =
    options?.overrides?.ipAddress ??
    (options?.skipIpLookup ? "" : await resolveClientIp());

  let timezone = "";
  try {
    timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
  } catch {
    timezone = "";
  }

  const screenResolution =
    typeof window !== "undefined" && window.screen
      ? `${window.screen.width}x${window.screen.height}`
      : "";

  return {
    utm_source: attr.utm_source,
    utm_medium: attr.utm_medium,
    utm_campaign: attr.utm_campaign,
    utm_term: attr.utm_term,
    utm_content: attr.utm_content,
    gclid: attr.gclid,
    fbclid: attr.fbclid,
    ipAddress,
    deviceType: detectDeviceType(ua),
    browser: detectBrowser(ua),
    os: detectOS(ua),
    referrer: attr.referrer,
    landingUrl: attr.landingUrl,
    pageUrl: options?.pageUrl ?? (typeof window !== "undefined" ? window.location.href : ""),
    screenResolution,
    timezone,
    language: typeof navigator !== "undefined" ? navigator.language || "" : "",
    userAgent: ua,
    ...options?.overrides,
  };
}

/**
 * Converts a browser File into raw base64 (without the `data:...;base64,` prefix)
 * so Google Apps Script can decode and store it directly in Google Drive.
 */
export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === "string" ? reader.result : "";
      const commaIdx = result.indexOf(",");
      resolve(commaIdx >= 0 ? result.slice(commaIdx + 1) : result);
    };
    reader.onerror = () => reject(reader.error ?? new Error("Failed to read file"));
    reader.readAsDataURL(file);
  });
}

/**
 * Sends a POST request to the Google Apps Script Web App (`doPost`).
 * Uses `text/plain;charset=utf-8` so browsers skip the CORS OPTIONS preflight
 * (which Google Apps Script does not support) while still sending valid JSON.
 */
export async function submitToGoogleSheet(
  payload: SheetSubmissionPayload,
  options?: { webhookUrl?: string; timeoutMs?: number; skipIpLookup?: boolean },
): Promise<SheetSubmissionResult> {
  const webhookUrl = (options?.webhookUrl ?? getGoogleSheetsWebhookUrl()).trim();
  if (!webhookUrl) {
    return { ok: false, skipped: true };
  }

  const secret = getGoogleSheetsSecret();
  const meta = await collectTrackingMeta({
    ...(payload.pageUrl ? { pageUrl: payload.pageUrl } : {}),
    ...(options?.skipIpLookup !== undefined ? { skipIpLookup: options.skipIpLookup } : {}),
    ...(payload.meta ? { overrides: payload.meta } : {}),
  });

  const body = JSON.stringify({
    formType: payload.formType,
    refId: payload.refId,
    pageUrl: meta.pageUrl,
    meta,
    data: payload.data,
    ...(secret ? { secret } : {}),
  });

  const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
  const timeoutId =
    controller && (options?.timeoutMs ?? 25000) > 0
      ? setTimeout(() => controller.abort(), options?.timeoutMs ?? 25000)
      : null;

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body,
      redirect: "follow",
      ...(controller ? { signal: controller.signal } : {}),
    });

    if (!response.ok) {
      return { ok: false, error: `HTTP ${response.status}` };
    }

    const text = await response.text();
    try {
      const parsed = JSON.parse(text) as SheetSubmissionResult;
      return {
        ok: Boolean(parsed.ok),
        sheet: parsed.sheet,
        row: parsed.row,
        cvUrl: parsed.cvUrl,
        error: parsed.error,
      };
    } catch {
      return { ok: true };
    }
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Network error submitting form",
    };
  } finally {
    if (timeoutId) clearTimeout(timeoutId);
  }
}
