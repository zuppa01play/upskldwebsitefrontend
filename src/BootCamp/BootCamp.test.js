import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import useRazorpay from "../hooks/useRazorpay";
import BootCamp from "./BootCamp";

jest.mock("react-router-dom", () => {
  const React = require("react");
  return {
    Link: ({ to, children, ...props }) =>
      React.createElement("a", { href: to, ...props }, children),
  };
});

jest.mock("../hooks/useRazorpay", () => ({
  __esModule: true,
  default: jest.fn(),
}));

test("plays release 2 after the first bootcamp video ends", () => {
  useRazorpay.mockReturnValue({ pay: jest.fn(), loading: false });
  render(<BootCamp />);

  const firstVideo = screen.getByLabelText("Upskld AI Bootcamp video release 1");
  const firstSource = firstVideo.getAttribute("src");
  expect(
    screen.getByText("Part 1 of 2 · Part 2 plays after this video.")
  ).toBeInTheDocument();

  fireEvent.ended(firstVideo);

  const secondVideo = screen.getByLabelText("Upskld AI Bootcamp video release 2");
  expect(screen.getByText("Part 2 of 2")).toBeInTheDocument();
  expect(secondVideo).toBe(firstVideo);
  expect(secondVideo.getAttribute("src")).not.toBe(firstSource);
});
