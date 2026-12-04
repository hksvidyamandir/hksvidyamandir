import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { HeroFilm } from "@/components/site/HeroFilm";
import { EnquiryForm } from "@/components/site/EnquiryForm";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ children, to, search, ...props }: { children: React.ReactNode; to: string; search?: { visit?: string } }) => (
    <a href={search?.visit ? `${to}?visit=${search.visit}` : to} {...props}>{children}</a>
  ),
}));

class ObserverStub { observe() {} unobserve() {} disconnect() {} }
globalThis.ResizeObserver = ObserverStub as unknown as typeof ResizeObserver;
HTMLMediaElement.prototype.play = () => Promise.resolve();

afterEach(cleanup);

describe("Homepage two-slide looping video banner", () => {
  it("renders both looping banner videos and switches between slides via arrows and dots", () => {
    render(<HeroFilm />);

    const videos = Array.from(document.querySelectorAll("video"));
    expect(videos).toHaveLength(2);
    expect(videos[0]?.getAttribute("src")).toBe("/media/hks-admissions-hero-banner-v2.mp4");
    expect(videos[1]?.getAttribute("src")).toBe("/media/hks-legacy-building-banner.mp4");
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
  });
});

describe("Visit enquiry", () => {
  it("passes the requested visit type into the enquiry message", () => {
    const open = vi.spyOn(window, "open").mockImplementation(() => null);
    render(<EnquiryForm title="Schedule a virtual visit" visit="virtual" />);

    fireEvent.change(screen.getByPlaceholderText("Parent's name"), { target: { value: "Anitha" } });
    fireEvent.change(screen.getByPlaceholderText("Phone number"), { target: { value: "9812345678" } });
    fireEvent.change(screen.getByPlaceholderText("Student's name"), { target: { value: "Riya" } });
    fireEvent.change(screen.getAllByRole("combobox")[0]!, { target: { value: "Grade 5" } });
    fireEvent.submit(screen.getByRole("button", { name: /send enquiry/i }).closest("form")!);

    const url = String(open.mock.calls[0]?.[0] ?? "");
    expect(decodeURIComponent(url)).toContain("Visit requested: Virtual visit (online)");
    open.mockRestore();
  });
});
