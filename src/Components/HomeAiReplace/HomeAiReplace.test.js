import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import HomeAiReplace from "./HomeAiReplace";
import CourseDetailsPage from "./CourseDetailsPage";
import courses from "./courseData";
import useRazorpay from "../../hooks/useRazorpay";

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

jest.mock("../../hooks/useRazorpay", () => ({
  __esModule: true,
  default: jest.fn(),
}));

const originalFetch = global.fetch;
let modifiedPrice;
let originalPrice;
afterEach(() => {
  global.fetch = originalFetch;
  if (modifiedPrice) modifiedPrice.amount = originalPrice;
  modifiedPrice = null;
  originalPrice = null;
});

test("course cards stay concise and link to individual detail pages", () => {
  window.history.replaceState({}, "", "/");
  useRazorpay.mockReturnValue({ pay: jest.fn(), loading: false });
  render(<HomeAiReplace />);

  expect(screen.getByRole("heading", { name: "AI for Data Analytics" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "AI for Sales" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "AI for Finance" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "AI for HR" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "AI for Seniors" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "AI for One-Person Enterprise" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "AI for Sustainability" })).toBeInTheDocument();
  // expect(screen.getByRole("heading", { name: "Mail Testing" })).toBeInTheDocument();

  const detailsLinks = screen.getAllByRole("link", { name: /View details for/ });
  expect(detailsLinks).toHaveLength(8);
  expect(detailsLinks[0]).toHaveAttribute("href", "/courses/data-analytics");
  expect(screen.queryByText("₹1,500")).not.toBeInTheDocument();
  expect(screen.getAllByText("Upcoming")).toHaveLength(3);
  expect(screen.getAllByText("Live enrollment open")).toHaveLength(4);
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
  useRazorpay.mockReturnValue({ pay: jest.fn(), loading: false });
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
  useRazorpay.mockReturnValue({ pay: jest.fn(), loading: false });
  render(<CourseDetailsPage />);

  expect(screen.getByRole("heading", { name: "Course modules" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: moduleTitle })).toBeInTheDocument();
  expect(screen.getAllByRole("listitem")).toHaveLength(moduleCount);
});

test("shows bonus modules and guided cohort outcomes", () => {
  window.history.replaceState({}, "", "/courses/data-analytics");
  useRazorpay.mockReturnValue({ pay: jest.fn(), loading: false });
  const { unmount } = render(<CourseDetailsPage />);

  expect(screen.getByRole("heading", { name: "Bonus: Data presentation" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Guided cohort experience" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Project implementation" })).toBeInTheDocument();

  unmount();
  window.history.replaceState({}, "", "/courses/sustainability");
  render(<CourseDetailsPage />);

  expect(screen.getByRole("heading", { name: "Bonus: AI agents" })).toBeInTheDocument();
});

test.each([
  ["data-analytics", "AI for Data Analytics", 2000],
  ["sales", "AI for Sales", 3500],
  ["finance", "AI for Finance", 2000],
  ["hr", "AI for HR", 3500],
])("asks for learner details before paying for %s Basic Live", async (courseId, title, amount) => {
  window.history.replaceState({}, "", `/courses/${courseId}`);
  const pay = jest.fn();
  useRazorpay.mockReturnValue({ pay, loading: false });
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async () => ({ success: true }),
  });
  render(<CourseDetailsPage />);

  fireEvent.click(
    screen.getByRole("button", { name: `Enroll in Basic Live course for ${title}` })
  );

  expect(pay).not.toHaveBeenCalled();
  expect(screen.queryByRole("button", { name: /Advanced Live/ })).not.toBeInTheDocument();

  fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Taylor Learner" } });
  fireEvent.change(screen.getByLabelText("Email"), { target: { value: "taylor@example.com" } });
  fireEvent.change(screen.getByLabelText("Phone number"), { target: { value: "9876543210" } });
  fireEvent.change(screen.getByLabelText("City / place"), { target: { value: "Chennai" } });
  fireEvent.click(screen.getByRole("button", { name: "Continue to payment" }));

  const taxableAmount = amount;
  const gstAmount = Math.round((amount * 0.18) * 100) / 100;
  const totalAmount = taxableAmount + gstAmount;
  expect(screen.getByText("GST (18%)")).toBeInTheDocument();
  expect(screen.getByText("Total to pay")).toBeInTheDocument();

  expect(pay).toHaveBeenCalledWith(
    expect.objectContaining({
      amount: totalAmount,
      description: `${title} - Basic Live Course`,
      prefill: {
        name: "Taylor Learner",
        email: "taylor@example.com",
        contact: "9876543210",
      },
      notes: expect.objectContaining({
        type: "course",
        courseId,
        tier: "Basic",
        format: "Live",
        gstRate: "18",
        gstInclusive: "false",
        taxableAmount: String(taxableAmount),
        gstAmount: String(gstAmount),
        totalAmount: String(totalAmount),
      }),
    })
  );

  const paymentData = {
    razorpay_order_id: "order_test",
    razorpay_payment_id: "pay_test",
    razorpay_signature: "signature_test",
  };
  await act(async () => pay.mock.calls[0][0].onSuccess(paymentData));

  const [confirmUrl, confirmOptions] = global.fetch.mock.calls[0];
  expect(confirmUrl).toContain("/api/course-enroll/confirm");
  expect(JSON.parse(confirmOptions.body)).toEqual({
    course: `${title} - Basic Live`,
    gstRate: 18,
    gstInclusive: false,
    taxableAmount,
    gstAmount,
    totalAmount,
    name: "Taylor Learner",
    email: "taylor@example.com",
    phone: "9876543210",
    city: "Chennai",
    ...paymentData,
  });
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
});

test("free Basic Live enrollment skips Razorpay and submits through student-form", async () => {
  const salesCourse = courses.find((item) => item.id === "sales");
  const livePrice = salesCourse.tiers[0].prices.find((price) => price.format === "Live");
  originalPrice = livePrice.amount;
  modifiedPrice = livePrice;
  livePrice.amount = "₹0";

  window.history.replaceState({}, "", "/courses/sales");
  const pay = jest.fn();
  useRazorpay.mockReturnValue({ pay, loading: false });
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async () => ({ success: true }),
  });
  render(<CourseDetailsPage />);

  fireEvent.click(screen.getByRole("button", { name: "Enroll in Basic Live course for AI for Sales" }));
  fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Taylor Learner" } });
  fireEvent.change(screen.getByLabelText("Email"), { target: { value: "taylor@example.com" } });
  fireEvent.change(screen.getByLabelText("Phone number"), { target: { value: "9876543210" } });
  fireEvent.change(screen.getByLabelText("City / place"), { target: { value: "Chennai" } });
  fireEvent.click(screen.getByRole("button", { name: "Complete free enrollment" }));

  await waitFor(() => expect(global.fetch).toHaveBeenCalled());
  expect(pay).not.toHaveBeenCalled();
  expect(global.fetch.mock.calls[0][0]).toContain("/api/student-form");
  expect(JSON.parse(global.fetch.mock.calls[0][1].body)).toEqual(
    expect.objectContaining({
      fullName: "Taylor Learner",
      email: "taylor@example.com",
      phone: "9876543210",
      city: "Chennai",
      detail: "AI for Sales - Basic Live",
    })
  );

});

test("creates a ₹1 Razorpay checkout for the exact Mail Testing course option", async () => {
  window.history.replaceState({}, "", "/courses/mail-testing");
  const pay = jest.fn();
  useRazorpay.mockReturnValue({ pay, loading: false });
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async () => ({ success: true }),
  });
  render(<CourseDetailsPage />);

  fireEvent.click(
    screen.getByRole("button", {
      name: "Enroll in Test Self-paced course for Mail Testing",
    })
  );
  fireEvent.change(screen.getByLabelText("Name"), {
    target: { value: "Taylor Learner" },
  });
  fireEvent.change(screen.getByLabelText("Email"), {
    target: { value: "taylor@example.com" },
  });
  fireEvent.change(screen.getByLabelText("Phone number"), {
    target: { value: "9876543210" },
  });
  fireEvent.change(screen.getByLabelText("City / place"), {
    target: { value: "Chennai" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Continue to payment" }));

  expect(pay).toHaveBeenCalledWith(
    expect.objectContaining({
      amount: 1.18,
      description: "Mail Testing · Test · Self-paced",
      notes: expect.objectContaining({
        course: "Mail Testing · Test · Self-paced",
        courseTitle: "Mail Testing",
        tier: "Test",
        format: "Self-paced",
        gstRate: "18",
        gstInclusive: "false",
        taxableAmount: "1",
        gstAmount: "0.18",
        totalAmount: "1.18",
      }),
    })
  );
  expect(screen.getByText("Course price")).toBeInTheDocument();
  expect(screen.getByText("GST (18%)")).toBeInTheDocument();
  expect(screen.getByText("₹0.18")).toBeInTheDocument();
  expect(screen.getByText("Total to pay")).toBeInTheDocument();
  expect(screen.getByText("₹1.18")).toBeInTheDocument();

  const paymentData = {
    razorpay_order_id: "order_test",
    razorpay_payment_id: "pay_test",
    razorpay_signature: "signature_test",
  };
  await act(async () => pay.mock.calls[0][0].onSuccess(paymentData));

  expect(JSON.parse(global.fetch.mock.calls[0][1].body)).toEqual({
    course: "Mail Testing · Test · Self-paced",
    gstRate: 18,
    gstInclusive: false,
    taxableAmount: 1,
    gstAmount: 0.18,
    totalAmount: 1.18,
    name: "Taylor Learner",
    email: "taylor@example.com",
    phone: "9876543210",
    city: "Chennai",
    ...paymentData,
  });
});

test("upcoming courses do not offer live enrollment", () => {
  window.history.replaceState({}, "", "/courses/seniors");
  useRazorpay.mockReturnValue({ pay: jest.fn(), loading: false });
  render(<CourseDetailsPage />);

  expect(screen.getByText("Upcoming")).toBeInTheDocument();
  expect(screen.queryByRole("button", { name: /Enroll in/ })).not.toBeInTheDocument();
});
