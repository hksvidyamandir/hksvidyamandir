import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ThankYouView } from "@/routes/thank-you";
import { saveLastSubmission } from "@/lib/google-sheets";

vi.mock("@tanstack/react-router", () => ({
  createFileRoute: () => (opts: unknown) => opts,
  Link: ({ children, to, ...props }: { children: React.ReactNode; to: string }) => (
    <a href={to} {...props}>
      {children}
    </a>
  ),
}));

beforeEach(() => {
  window.sessionStorage.clear();
});

afterEach(cleanup);

describe("Thank You conversion page", () => {
  it("displays personalized enquiry confirmation with pre-filled WhatsApp and phone CTAs", () => {
    saveLastSubmission({
      formType: "enquiry",
      refId: "HKS-ENQ-5544",
      name: "Anitha",
      whatsappText: "Hello HKS Vidyamandir (HKS-ENQ-5544)\nParent: Anitha\nGrade: Grade 5",
      details: [
        { label: "Parent / Guardian", value: "Anitha" },
        { label: "Grade Applying For", value: "Grade 5" },
      ],
    });

    render(<ThankYouView type="enquiry" refId="HKS-ENQ-5544" />);

    expect(screen.getByRole("heading", { name: /Thank you, Anitha!/i })).toBeInTheDocument();
    expect(screen.getAllByText(/HKS-ENQ-5544/).length).toBeGreaterThan(0);

    const waLink = screen.getByRole("link", { name: /Chat with Admissions on WhatsApp/i });
    expect(waLink).toHaveAttribute("href", expect.stringContaining("https://wa.me/919513001414"));
    expect(decodeURIComponent(waLink.getAttribute("href") ?? "")).toContain("HKS-ENQ-5544");

    expect(screen.getByRole("link", { name: /Call \+91 95130 01414/i })).toHaveAttribute(
      "href",
      "tel:+919513001414",
    );
    expect(screen.getByRole("link", { name: /Get Directions/i })).toHaveAttribute(
      "href",
      "https://share.google/m9bKImJUMNet1FBQM",
    );
  });

  it("displays career CV link and HR WhatsApp/email actions for career submissions", () => {
    saveLastSubmission({
      formType: "career",
      refId: "HKS-CAR-2026-8888",
      name: "Ananya Rao",
      whatsappText: "Career Application HKS-CAR-2026-8888",
      mailtoHref: "mailto:info@hksvidyamandir.com?subject=Career",
      cvName: "Ananya_Rao_CV.pdf (120 KB)",
      cvUrl: "https://drive.google.com/file/d/mock/view",
      details: [{ label: "Position", value: "Academic Coordinators" }],
    });

    render(<ThankYouView type="career" refId="HKS-CAR-2026-8888" />);

    expect(screen.getByText(/Career Application & CV Received/i)).toBeInTheDocument();
    expect(screen.getByText(/Ananya_Rao_CV\.pdf/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /View CV/i })).toHaveAttribute(
      "href",
      "https://drive.google.com/file/d/mock/view",
    );
    expect(screen.getByRole("link", { name: /Message HR Desk on WhatsApp/i })).toBeInTheDocument();
  });
});
