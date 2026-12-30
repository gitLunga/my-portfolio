import { render, screen, fireEvent, within } from "@testing-library/react";
import App from "./App";

beforeEach(() => {
  window.history.pushState({}, "", "/");
});

test("the home page leads with the owner's name and the OST work", () => {
  render(<App />);

  expect(screen.getByRole("heading", { level: 1, name: "Lunga Nhlakanipho Ntshingila" })).toBeInTheDocument();
  expect(screen.getByRole("heading", { level: 2, name: "Osizweni Soccer Tournament" })).toBeInTheDocument();
  expect(screen.getByText(/I was the sole developer/i)).toBeInTheDocument();
});

test("the case study opens from the home page and links to the live site", () => {
  render(<App />);

  fireEvent.click(screen.getByRole("link", { name: "Read the OST case study" }));

  expect(window.location.pathname).toBe("/project/ost");
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Osizweni Soccer Tournament");
  expect(screen.getByRole("link", { name: /Open the live site/i })).toHaveAttribute("href", "https://ost-lws.netlify.app");
});

test("there is one main landmark and a skip link pointing at it", () => {
  render(<App />);

  expect(screen.getAllByRole("main")).toHaveLength(1);
  expect(screen.getByRole("main")).toHaveAttribute("id", "main-content");
  expect(screen.getByText("Skip to content")).toHaveAttribute("href", "#main-content");
});

test("an unknown address shows the not-found page", () => {
  window.history.pushState({}, "", "/no-such-page");
  render(<App />);

  expect(screen.getByRole("heading", { level: 1, name: "Page not found" })).toBeInTheDocument();
});

test("the studio header has a switch back to the developer portfolio", () => {
  window.history.pushState({}, "", "/studio");
  render(<App />);

  expect(screen.getByRole("navigation", { name: "Studio" })).toBeInTheDocument();
  const bar = screen.getByRole("navigation", { name: "Switch site" });
  expect(bar.closest("header")).not.toBeNull();
  expect(within(bar).getByText("Studio").closest("[aria-current]")).not.toBeNull();

  fireEvent.click(within(bar).getByRole("link", { name: "Developer portfolio" }));
  expect(window.location.pathname).toBe("/");
});

test("each platform links its public portals and opens its own case study", () => {
  render(<App />);

  for (const host of ["client.malcam.co.za", "admin.malcam.co.za", "applicant.indigent.malcam.co.za"]) {
    expect(document.querySelector(`a[href="https://${host}/"]`)).not.toBeNull();
  }
  // The only Indigent Register site linked is the one for residents.
  const linked = [...document.querySelectorAll('a[href^="https://"][href*="indigent"]')].map((a) => a.getAttribute("href"));
  expect([...new Set(linked)]).toEqual(["https://applicant.indigent.malcam.co.za/"]);

  fireEvent.click(screen.getByRole("link", { name: "How Indigent Register works" }));

  expect(window.location.pathname).toBe("/project/indigent-register");
  expect(screen.getByRole("heading", { level: 1, name: "Indigent Register" })).toBeInTheDocument();
  expect(screen.getByText("Staff sign-in")).toBeInTheDocument();
  expect(screen.queryByRole("link", { name: /open (the )?admin portal/i })).not.toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Open the applicant portal" })).toBeInTheDocument();
});

test("the work page can be narrowed to websites", () => {
  window.history.pushState({}, "", "/project");
  render(<App />);

  fireEvent.click(screen.getByRole("button", { name: /^Websites/ }));

  expect(screen.getByRole("button", { name: /^Websites/ })).toHaveAttribute("aria-pressed", "true");
  expect(screen.getByRole("link", { name: "Visit Creesto" })).toHaveAttribute("href", "https://sh-creesto.netlify.app/");
  expect(screen.queryByRole("heading", { name: "DOJCD Connect" })).not.toBeInTheDocument();
});

test("the moving parts can be paused and the choice is remembered", () => {
  render(<App />);

  fireEvent.click(screen.getByRole("button", { name: "Pause animations" }));

  expect(document.documentElement.dataset.motion).toBe("off");
  expect(localStorage.getItem("portfolio-motion")).toBe("off");
  expect(screen.getByRole("button", { name: "Play animations" })).toBeInTheDocument();
  delete document.documentElement.dataset.motion;
  localStorage.removeItem("portfolio-motion");
});

test("the home page introduces OST with its home page, not the knockout draw", () => {
  render(<App />);

  expect(screen.getByRole("img", { name: "OST home page" })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Visit the OST website" })).toHaveAttribute("href", "https://ost-lws.netlify.app");
  expect(screen.queryByRole("img", { name: /knockout draw/i })).not.toBeInTheDocument();
});

test.each(["/", "/about"])("%s shows the GovTech exhibition with its photo and post", (path) => {
  window.history.pushState({}, "", path);
  render(<App />);

  const section = screen.getByRole("region", { name: "GovTech 2025" });
  expect(within(section).getByRole("img", { name: /exhibition stall/i })).toBeInTheDocument();
  expect(within(section).getByText(/Broadcastly is/)).toBeInTheDocument();
  expect(within(section).getByRole("link", { name: /my post about the day/i }).getAttribute("href")).toMatch(
    /^https:\/\/www\.linkedin\.com\/posts\/.*govtech2025/
  );
});

test("Broadcastly is listed as a project, with the GovTech speaking role", () => {
  window.history.pushState({}, "", "/project");
  render(<App />);

  expect(screen.getByRole("heading", { name: "Broadcastly" })).toBeInTheDocument();
  expect(screen.getByText("Developed with Malcam Solution, and presented on stage")).toBeInTheDocument();

  fireEvent.click(screen.getAllByRole("link", { name: "About" })[0]);
  const section = screen.getByRole("region", { name: "GovTech 2025" });
  expect(within(section).getByText(/speaker and presenter/i)).toBeInTheDocument();
  expect(within(section).getByText(/WhatsApp-powered/)).toBeInTheDocument();
});
