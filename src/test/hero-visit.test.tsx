import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { HeroFilm } from "@/components/site/HeroFilm";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { readLastSubmission } from "@/lib/google-sheets";

const mockNavigate = vi.fn();

vi.mock("@tanstack/react-router", () => ({
  Link: ({ children, to, search, ...props }: { children: React.ReactNode; to: string; search?: { visit?: string } }) => (
    <a href={search?.visit ? `${to}?visit=${search.visit}` : to} {...props}>{children}</a>
  ),
  useNavigate: () => mockNavigate,
}));

class ObserverStub { observe() {} unobserve() {} disconnect() {} }
globalThis.ResizeObserver = ObserverStub as unknown as typeof ResizeObserver;
HTMLMediaElement.prototype.play = () => Promise.resolve();

afterEach(cleanup);

function mockViewport(isDesktop: boolean) {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: isDesktop,
    media: query,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
}

describe("Homepage two-slide looping video banner", () => {
  it("renders both looping banner videos for desktop viewports and switches slides", () => {
    const origMatchMedia = window.matchMedia;
    mockViewport(true);
    try {
      render(<HeroFilm />);

      const videos = Array.from(document.querySelectorAll("video"));
      expect(videos).toHaveLength(2);
      expect(videos[0]?.getAttribute("src")).toBe("/media/hks-admissions-hero-desktop.mp4");
      expect(videos[1]?.getAttribute("src")).toBe("/media/hks-legacy-hero-desktop.mp4");
      expect(videos[0]?.loop).toBe(true);
      expect(videos[1]?.loop).toBe(true);

      const tabs = screen.getAllByRole("tab");
      expect(tabs).toHaveLength(2);
      expect(tabs[0]).toHaveAttribute("aria-selected", "true");
      expect(tabs[1]).toHaveAttribute("aria-selected", "false");

      fireEvent.click(screen.getByRole("button", { name: "Next video slide" }));
      expect(tabs[0]).toHaveAttribute("aria-selected", "false");
      expect(tabs[1]).toHaveAttribute("aria-selected", "true");

      fireEvent.click(screen.getByRole("button", { name: "Previous video slide" }));
      expect(tabs[0]).toHaveAttribute("aria-selected", "true");
    } finally {
      window.matchMedia = origMatchMedia;
    }
  });

  it("loads the mobile 1080x1350 videos when viewport is under 768px", () => {
    const origMatchMedia = window.matchMedia;
    mockViewport(false);
    try {
      render(<HeroFilm />);
      const videos = Array.from(document.querySelectorAll("video"));
      expect(videos[0]?.getAttribute("src")).toBe("/media/hks-admissions-hero-mobile.mp4");
      expect(videos[1]?.getAttribute("src")).toBe("/media/hks-legacy-hero-mobile.mp4");
    } finally {
      window.matchMedia = origMatchMedia;
    }
  });
});

describe("Visit enquiry", () => {
  it("saves visit enquiry details and redirects to /thank-you", async () => {
    mockNavigate.mockReset();
    window.sessionStorage.clear();
    render(<EnquiryForm title="Schedule a virtual visit" visit="virtual" />);

    fireEvent.change(screen.getByPlaceholderText("Parent's name"), { target: { value: "Anitha" } });
    fireEvent.change(screen.getByPlaceholderText("Phone number"), { target: { value: "9812345678" } });
    fireEvent.change(screen.getByPlaceholderText("Student's name"), { target: { value: "Riya" } });
    fireEvent.change(screen.getAllByRole("combobox")[0]!, { target: { value: "Grade 5" } });
    fireEvent.submit(screen.getByRole("button", { name: /send enquiry/i }).closest("form")!);

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith(
        expect.objectContaining({
          to: "/thank-you",
          search: expect.objectContaining({ type: "enquiry" }),
        }),
      );
    });

    const summary = readLastSubmission();
    expect(summary?.whatsappText).toContain("Visit requested: Virtual visit (online)");
  });
});
