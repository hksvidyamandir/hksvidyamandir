import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { ExperienceStories } from "@/components/site/ExperienceStories";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ children, to, ...props }: { children: React.ReactNode; to: string }) => (
    <a href={to} {...props}>
      {children}
    </a>
  ),
}));
afterEach(cleanup);
class Obs {
  observe() {}
  unobserve() {}
  disconnect() {}
}
vi.stubGlobal("IntersectionObserver", Obs);
vi.stubGlobal("ResizeObserver", Obs);
window.matchMedia ??= (() => ({
  matches: false,
  addListener() {},
  removeListener() {},
  addEventListener() {},
  removeEventListener() {},
})) as never;

it("opens a vertical YouTube Short embed when clicked and removes it when closed", () => {
  render(<ExperienceStories />);
  fireEvent.click(screen.getByRole("button", { name: "Play YouTube Short: A Mother's Trust" }));
  const iframe = document.querySelector("iframe");
  expect(iframe?.src).toContain("youtube.com/embed/fvoBlkmgYo0");
  fireEvent.click(screen.getByRole("button", { name: "Close" }));
  expect(document.querySelector("iframe")).toBeNull();
});

it("shows eight YouTube Shorts cards in the carousel with prev/next arrows", () => {
  render(<ExperienceStories />);
  expect(document.querySelectorAll(".experience-slide")).toHaveLength(8);
  expect(document.querySelectorAll(".experience-short-card")).toHaveLength(8);
  expect(screen.getByRole("button", { name: "Previous short" })).toBeTruthy();
  expect(screen.getByRole("button", { name: "Next short" })).toBeTruthy();
});
