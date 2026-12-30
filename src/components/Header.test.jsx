import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { ThemeProvider } from "../context/ThemeContext";
import Header from "./Header";

function renderHeader() {
  return render(
    <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <ThemeProvider>
        <Header />
      </ThemeProvider>
    </MemoryRouter>
  );
}

test("offers every primary destination", () => {
  renderHeader();

  for (const [name, href] of [
    ["Work", "/project"],
    ["About", "/about"],
    ["Résumé", "/resume"],
    ["Contact", "/contact"],
    ["Studio", "/studio"],
  ]) {
    expect(screen.getByRole("link", { name })).toHaveAttribute("href", href);
  }
});

test("the menu button opens the menu and Escape closes it", () => {
  renderHeader();

  fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
  expect(screen.getByRole("button", { name: "Close menu" })).toHaveAttribute("aria-expanded", "true");

  fireEvent.keyDown(window, { key: "Escape" });
  expect(screen.getByRole("button", { name: "Open menu" })).toHaveAttribute("aria-expanded", "false");
});

test("following a link closes the menu", () => {
  renderHeader();

  fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
  fireEvent.click(screen.getByRole("link", { name: "About" }));

  expect(screen.getByRole("button", { name: "Open menu" })).toBeInTheDocument();
});

test("the theme button flips data-theme on <html>", () => {
  localStorage.setItem("portfolio-theme", "dark");
  renderHeader();

  fireEvent.click(screen.getByRole("button", { name: "Toggle theme" }));

  expect(document.documentElement.getAttribute("data-theme")).toBe("light");
});
