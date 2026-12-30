import { render, screen, fireEvent } from "@testing-library/react";
import StudioQuote from "./StudioQuote";

const total = () => screen.getByTestId("quote-total").textContent;
const pickPackage = (name) => fireEvent.click(screen.getByRole("radio", { name }));
const toggleExtra = (name) => fireEvent.click(screen.getByRole("checkbox", { name }));
const whatsAppMessage = () =>
  new URL(screen.getByRole("link", { name: "Send on WhatsApp" }).getAttribute("href")).searchParams.get("text");

// Prices group thousands with a non-breaking space.
const rand = (text) => text.replace(/(\d) (\d{3})/g, "$1\u00a0$2");

test("starts on the first package", () => {
  render(<StudioQuote />);
  expect(total()).toBe(rand("R600 – R1 000"));
});

test("choosing another package updates the estimate", () => {
  render(<StudioQuote />);
  pickPackage(/Payment Gateway/);
  expect(total()).toBe(rand("R2 500 – R5 000"));
});

test("extras add to the package range and can be removed", () => {
  render(<StudioQuote />);
  pickPackage(/Payment Gateway/);
  toggleExtra(/Basic SEO setup/);
  toggleExtra(/Simple logo design/);
  expect(total()).toBe(rand("R2 950 – R5 900"));

  toggleExtra(/Basic SEO setup/);
  toggleExtra(/Simple logo design/);
  expect(total()).toBe(rand("R2 500 – R5 000"));
});

test("the maintenance package does not charge its first month twice", () => {
  render(<StudioQuote />);
  toggleExtra(/First month of maintenance/);
  pickPackage(/Monthly Maintenance/);

  expect(screen.queryByRole("checkbox", { name: /First month of maintenance/ })).not.toBeInTheDocument();
  expect(total()).toBe("R150 – R600");
});

test("the WhatsApp message carries the package, total, name and project", () => {
  render(<StudioQuote />);
  pickPackage(/Small Business Site/);
  fireEvent.change(screen.getByLabelText("Your name"), { target: { value: "Thandiwe" } });
  fireEvent.change(screen.getByLabelText("What's the project?"), { target: { value: "A site for my catering business" } });

  const message = whatsAppMessage();
  expect(message).toContain("Small Business Site");
  expect(message).toContain(rand("R1 000 – R2 500"));
  expect(message).toContain("Thandiwe");
  expect(message).toContain("A site for my catering business");
});
