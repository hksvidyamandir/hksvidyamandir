import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { captureAttribution, fileToBase64, submitToGoogleSheet } from "@/lib/google-sheets";

beforeEach(() => {
  window.sessionStorage.clear();
  window.history.replaceState({}, "", "/");
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("Google Sheets POST & Attribution tracking", () => {
  it("skips cleanly without calling fetch when no webhook URL is configured", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    const result = await submitToGoogleSheet(
      {
        formType: "enquiry",
        refId: "HKS-ENQ-1234",
        data: { parent: "Asha", phone: "9876543210" },
      },
      { webhookUrl: "", skipIpLookup: true },
    );
    expect(result).toEqual({ ok: false, skipped: true });
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("persists UTMs, gclid, fbclid, and landing URL across SPA navigation", () => {
    window.history.replaceState(
      {},
      "",
      "/?utm_source=google&utm_medium=cpc&utm_campaign=admissions_2026&utm_term=cbse_kengeri&utm_content=hero_video&gclid=GCLID123&fbclid=FBCLID456",
    );
    const initial = captureAttribution({ prefetchIp: false });
    expect(initial.utm_source).toBe("google");
    expect(initial.utm_medium).toBe("cpc");
    expect(initial.utm_campaign).toBe("admissions_2026");
    expect(initial.utm_term).toBe("cbse_kengeri");
    expect(initial.utm_content).toBe("hero_video");
    expect(initial.gclid).toBe("GCLID123");
    expect(initial.fbclid).toBe("FBCLID456");

    // Navigate to another route without UTMs — attribution must persist
    window.history.replaceState({}, "", "/admissions");
    const persisted = captureAttribution({ prefetchIp: false });
    expect(persisted.utm_source).toBe("google");
    expect(persisted.utm_campaign).toBe("admissions_2026");
    expect(persisted.gclid).toBe("GCLID123");
    expect(persisted.landingUrl).toContain("utm_source=google");
  });

  it("sends a CORS-safe POST request with UTMs, IP address, device info, and JSON payload", async () => {
    window.history.replaceState(
      {},
      "",
      "/careers?utm_source=instagram&utm_medium=paid&utm_campaign=hiring_2026",
    );
    captureAttribution({ prefetchIp: false });

    const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(
        JSON.stringify({
          ok: true,
          sheet: "Careers",
          row: 12,
          cvUrl: "https://drive.google.com/file/d/abc123/view",
        }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      ),
    );

    const res = await submitToGoogleSheet(
      {
        formType: "career",
        refId: "HKS-CAR-2026-4242",
        pageUrl: "https://hksvidyamandir.com/careers",
        meta: { ipAddress: "103.21.58.14" },
        data: { fullName: "Ananya Rao", role: "Teaching Professionals", cvName: "cv.pdf" },
      },
      { webhookUrl: "https://script.google.com/macros/s/test-id/exec", skipIpLookup: true },
    );

    expect(fetchSpy).toHaveBeenCalledTimes(1);
    const [url, init] = fetchSpy.mock.calls[0]!;
    expect(url).toBe("https://script.google.com/macros/s/test-id/exec");
    expect(init?.method).toBe("POST");
    expect(init?.redirect).toBe("follow");
    expect(init?.headers).toEqual({ "Content-Type": "text/plain;charset=utf-8" });

    const sentBody = JSON.parse(String(init?.body));
    expect(sentBody.formType).toBe("career");
    expect(sentBody.refId).toBe("HKS-CAR-2026-4242");
    expect(sentBody.data.fullName).toBe("Ananya Rao");
    expect(sentBody.meta.utm_source).toBe("instagram");
    expect(sentBody.meta.utm_medium).toBe("paid");
    expect(sentBody.meta.utm_campaign).toBe("hiring_2026");
    expect(sentBody.meta.ipAddress).toBe("103.21.58.14");
    expect(sentBody.meta.deviceType).toBeTruthy();
    expect(sentBody.meta.browser).toBeTruthy();
    expect(sentBody.meta.os).toBeTruthy();

    expect(res).toEqual({
      ok: true,
      sheet: "Careers",
      row: 12,
      cvUrl: "https://drive.google.com/file/d/abc123/view",
      error: undefined,
    });
  });

  it("returns ok:false on network failure without throwing", async () => {
    vi.spyOn(globalThis, "fetch").mockRejectedValue(new Error("Offline"));

    const res = await submitToGoogleSheet(
      { formType: "hero_enquiry", refId: "HKS-1001", data: { parent: "Kiran" } },
      { webhookUrl: "https://script.google.com/macros/s/test-id/exec", skipIpLookup: true },
    );
    expect(res.ok).toBe(false);
    expect(res.error).toContain("Offline");
  });

  it("converts uploaded CV files to raw base64", async () => {
    const file = new File(["Hello HKS CV"], "resume.pdf", { type: "application/pdf" });
    const b64 = await fileToBase64(file);
    expect(b64).toBe(btoa("Hello HKS CV"));
  });
});
