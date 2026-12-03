import { render, screen } from "@testing-library/react";
import HomeAiReplace from "./HomeAiReplace";
import CourseDetailsPage from "./CourseDetailsPage";

jest.mock("react-router-dom", () => {
  const React = require("react");
  return {
    Link: ({ to, children, ...props }) =>
      React.createElement("a", { href: to, ...props }, children),
    Navigate: () => null,
    useParams: () => ({
      courseId: globalThis.location.pathname.split("/").filter(Boolean).pop(),
    }),
  };
});

test("course cards stay concise and link to individual detail pages", () => {
  window.history.replaceState({}, "", "/");
  render(<HomeAiReplace />);

  expect(screen.getByRole("heading", { name: "AI for Data Analytics" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "AI for Sales" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "AI for Finance" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "AI for HR" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "AI for Seniors" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "AI for One-Person Enterprise" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "AI for Sustainability" })).toBeInTheDocument();

  const detailsLinks = screen.getAllByRole("link", { name: /View details for/ });
  expect(detailsLinks).toHaveLength(7);
  expect(detailsLinks[0]).toHaveAttribute("href", "/courses/data-analytics");
  expect(screen.queryByText("₹1,500")).not.toBeInTheDocument();
});

test.each([
  ["data-analytics", "AI for Data Analytics", ["₹800", "₹2,000", "₹2,500", "₹6,000", "₹10,000"]],
  ["sales", "AI for Sales", ["₹1,500", "₹3,500", "₹4,500", "₹8,000"]],
  ["finance", "AI for Finance", ["₹800", "₹2,000", "₹2,500", "₹6,000"]],
  ["hr", "AI for HR", ["₹1,500", "₹3,500"]],
  ["seniors", "AI for Seniors", ["₹1,500", "₹3,500"]],
  [
    "one-person-enterprise",
    "AI for One-Person Enterprise",
    ["₹1,500", "₹3,500", "₹4,500", "₹10,000", "₹15,000"],
  ],
  [
    "sustainability",
    "AI for Sustainability",
    ["₹800", "₹2,000", "₹2,500", "₹6,000", "₹30,000"],
  ],
])("shows the correct tiers and prices for %s", (courseId, title, prices) => {
  window.history.replaceState({}, "", `/courses/${courseId}`);
  render(<CourseDetailsPage />);

  expect(screen.getByRole("heading", { level: 1, name: title })).toBeInTheDocument();
  prices.forEach((price) => expect(screen.getByText(price)).toBeInTheDocument());
});

test.each([
  ["data-analytics", "Basics of statistics", 15],
  ["sales", "The sales value chain", 12],
  ["finance", "Process engineering for AI", 12],
  ["hr", "Talent acquisition 1: sourcing", 6],
  ["seniors", "Your strategist", 6],
  ["one-person-enterprise", "The one-person enterprise", 15],
  ["sustainability", "Checking GHG calculations", 15],
])("shows the course modules for %s", (courseId, moduleTitle, moduleCount) => {
  window.history.replaceState({}, "", `/courses/${courseId}`);
  render(<CourseDetailsPage />);

  expect(screen.getByRole("heading", { name: "Course modules" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: moduleTitle })).toBeInTheDocument();
  expect(screen.getAllByRole("listitem")).toHaveLength(moduleCount);
});

test("shows bonus modules and guided cohort outcomes", () => {
  window.history.replaceState({}, "", "/courses/data-analytics");
  const { unmount } = render(<CourseDetailsPage />);

  expect(screen.getByRole("heading", { name: "Bonus: Data presentation" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Guided cohort experience" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Project implementation" })).toBeInTheDocument();

  unmount();
  window.history.replaceState({}, "", "/courses/sustainability");
  render(<CourseDetailsPage />);

  expect(screen.getByRole("heading", { name: "Bonus: AI agents" })).toBeInTheDocument();
});
