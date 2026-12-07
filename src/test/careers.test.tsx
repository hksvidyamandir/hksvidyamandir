import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CareerApplicationForm } from "@/components/site/CareerApplicationForm";
import { CareersPage } from "@/routes/careers";
import { ALL_CAREER_ROLES, CAREER_DEPARTMENTS, MAX_CV_SIZE_BYTES, validateCvFile } from "@/lib/careers-data";
import { NAV } from "@/lib/site";

vi.mock("@tanstack/react-router", () => ({
  createFileRoute: () => (opts: unknown) => opts,
  Link: ({ children, to, ...props }: { children: React.ReactNode; to: string }) => (
    <a href={to} {...props}>
      {children}
    </a>
  ),
}));

afterEach(cleanup);

describe("Careers navigation and open roles", () => {
  it("exposes Careers in the main navigation", () => {
    expect(NAV.some((item) => item.label === "Careers" && item.to === "/careers")).toBe(true);
  });

  it("renders all 3 hiring categories, all 9 roles, and pre-selects a role when Apply now is clicked", () => {
    const scrollIntoView = vi.fn();
    HTMLElement.prototype.scrollIntoView = scrollIntoView;

    render(<CareersPage />);

    for (const dept of CAREER_DEPARTMENTS) {
      expect(screen.getByRole("heading", { name: dept.title })).toBeInTheDocument();
    }
    for (const role of ALL_CAREER_ROLES) {
      expect(screen.getByRole("heading", { name: role.title })).toBeInTheDocument();
    }

    const applyButtons = screen.getAllByRole("button", { name: /Apply now/i });
    expect(applyButtons).toHaveLength(9);

    // Click "Apply now" on Teaching Professionals (2nd role)
    fireEvent.click(applyButtons[1]!);
    const roleSelect = screen.getByLabelText(/Role Applying For/i) as HTMLSelectElement;
    expect(roleSelect.value).toBe("Teaching Professionals");
    expect(scrollIntoView).toHaveBeenCalled();
  });
});

describe("CareerApplicationForm with CV upload", () => {
  it("rejects unsupported file formats and oversized CVs", () => {
    const invalidExe = new File(["binary"], "resume.exe", { type: "application/octet-stream" });
    expect(validateCvFile(invalidExe)).toMatch(/PDF, DOC, or DOCX/i);

    const oversized = new File([new Uint8Array(MAX_CV_SIZE_BYTES + 1)], "huge-cv.pdf", {
      type: "application/pdf",
    });
    expect(validateCvFile(oversized)).toMatch(/5 MB/i);

    render(<CareerApplicationForm />);
    const fileInput = screen.getByLabelText(/Upload CV \/ Resume/i);
    fireEvent.change(fileInput, { target: { files: [invalidExe] } });
    expect(
      screen.getByText(/Please upload your CV as a PDF, DOC, or DOCX file/i, {
        selector: "p span",
      }),
    ).toBeInTheDocument();
  });

  it("validates required fields, accepts a PDF CV upload, and generates a reference on submit", () => {
    render(<CareerApplicationForm />);

    // Submitting empty form shows validation errors including CV error
    fireEvent.click(screen.getByRole("button", { name: /Submit Application & CV/i }));
    expect(
      screen.getByText(/Enter your full name/i, { selector: "p span" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Upload your CV \/ Resume/i, { selector: "p span" }),
    ).toBeInTheDocument();

    // Fill out form
    fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: "Ananya Rao" } });
    fireEvent.change(screen.getByLabelText(/Email Address/i), {
      target: { value: "ananya.rao@example.com" },
    });
    fireEvent.change(screen.getByLabelText(/Phone \/ WhatsApp Number/i), {
      target: { value: "+91 98765 43210" },
    });
    fireEvent.change(screen.getByLabelText(/Role Applying For/i), {
      target: { value: "Academic Coordinators" },
    });
    fireEvent.change(screen.getByLabelText(/Total Experience/i), {
      target: { value: "5–10 years" },
    });
    fireEvent.change(screen.getByLabelText(/Highest Qualification/i), {
      target: { value: "M.Sc., B.Ed." },
    });

    // Attach valid PDF CV
    const validCv = new File(["%PDF-1.4 mock cv content"], "Ananya_Rao_CV.pdf", {
      type: "application/pdf",
    });
    const fileInput = screen.getByLabelText(/Upload CV \/ Resume/i);
    fireEvent.change(fileInput, { target: { files: [validCv] } });

    expect(screen.getByText("Ananya_Rao_CV.pdf")).toBeInTheDocument();
    expect(screen.getByText(/Ready to submit/i)).toBeInTheDocument();

    // Submit form
    fireEvent.click(screen.getByRole("button", { name: /Submit Application & CV/i }));

    expect(screen.getByText(/Application Reference · HKS-CAR-/i)).toBeInTheDocument();
    expect(screen.getByText(/Application ready for Ananya Rao/i)).toBeInTheDocument();
    expect(screen.getAllByText("Ananya_Rao_CV.pdf").length).toBeGreaterThan(0);
    expect(screen.getByRole("link", { name: /Email HR & Attach CV/i })).toHaveAttribute(
      "href",
      expect.stringContaining("mailto:info@hksvidyamandir.com"),
    );
  });
});
