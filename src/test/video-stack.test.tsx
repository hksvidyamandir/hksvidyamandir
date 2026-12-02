import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { VideoStack } from "@/components/site/VideoStack";

afterEach(cleanup);
vi.stubGlobal("PointerEvent", MouseEvent);
window.matchMedia = vi.fn().mockReturnValue({ matches: true, addEventListener() {}, removeEventListener() {} });
HTMLElement.prototype.setPointerCapture = vi.fn();

it("advances on a left swipe without opening the video, and reverses on a right swipe", () => {
  render(<VideoStack />);
  const stage = document.querySelector(".vstack-stage");
  if (!stage) throw new Error("Video stage missing");
  fireEvent.pointerDown(stage, { clientX: 240, clientY: 100 });
  fireEvent.pointerUp(stage, { clientX: 100, clientY: 110 });
  fireEvent.click(stage);
  expect(screen.getByRole("button", { name: "Play Annual Sports Day 2024–25" })).toBeTruthy();
  expect(document.querySelector("iframe")).toBeNull();
  fireEvent.pointerDown(stage, { clientX: 100, clientY: 100 });
  fireEvent.pointerUp(stage, { clientX: 240, clientY: 110 });
  expect(screen.getByRole("button", { name: "Play 16th Annual School Day Celebration" })).toBeTruthy();
});

it("leaves selection unchanged during vertical scrolling and opens the horizontal YouTube embed on tap", () => {
  render(<VideoStack />);
  const stage = document.querySelector(".vstack-stage");
  if (!stage) throw new Error("Video stage missing");
  fireEvent.pointerDown(stage, { clientX: 150, clientY: 100 });
  fireEvent.pointerUp(stage, { clientX: 160, clientY: 250 });
  fireEvent.click(screen.getByRole("button", { name: "Play 16th Annual School Day Celebration" }));
  const iframe = document.querySelector("iframe");
  expect(iframe?.src).toContain("youtube.com/embed/WTGqcrcynnk");
});

it("wraps the arrows across all six horizontal YouTube videos", () => {
  render(<VideoStack />);
  fireEvent.click(screen.getByRole("button", { name: "Previous video" }));
  expect(screen.getByRole("button", { name: "Play Sayonara Farewell Celebration" })).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "Next video" }));
  expect(screen.getByRole("button", { name: "Play 16th Annual School Day Celebration" })).toBeTruthy();
});
