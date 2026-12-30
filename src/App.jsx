import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import PortfolioLayout from "./components/PortfolioLayout";
import ScrollToTop from "./components/ScrollToTop";
import Seo from "./components/Seo";
import Home from "./pages/Home";
import Work from "./pages/Work";
import OstCaseStudy from "./pages/OstCaseStudy";
import PlatformCaseStudy from "./pages/PlatformCaseStudy";
import { PLATFORMS, platformPath } from "./data/platforms";
import About from "./pages/About";
import Resume from "./pages/Resume";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import StudioLayout from "./studio/StudioLayout";
import StudioHome from "./studio/pages/StudioHome";
import StudioServices from "./studio/pages/StudioServices";
import StudioWork from "./studio/pages/StudioWork";
import StudioProcess from "./studio/pages/StudioProcess";
import StudioQuote from "./studio/pages/StudioQuote";

export function AppShell() {
  return (
    <ThemeProvider>
      <ScrollToTop />
      <Seo />
      <Routes>
        <Route element={<PortfolioLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/project" element={<Work />} />
          <Route path="/project/ost" element={<OstCaseStudy />} />
          {PLATFORMS.map((p) => (
            <Route key={p.id} path={platformPath(p.id)} element={<PlatformCaseStudy key={p.id} id={p.id} />} />
          ))}
          <Route path="/about" element={<About />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>

        {/* Lungas Web Lab is the freelance side, with its own header, footer and look. */}
        <Route path="/studio" element={<StudioLayout />}>
          <Route index element={<StudioHome />} />
          <Route path="services" element={<StudioServices />} />
          <Route path="work" element={<StudioWork />} />
          <Route path="process" element={<StudioProcess />} />
          <Route path="quote" element={<StudioQuote />} />
        </Route>
      </Routes>
    </ThemeProvider>
  );
}

export default function App() {
  return (
    // BASE_URL is "/" on Netlify and "/my-portfolio/" on GitHub Pages.
    <BrowserRouter
      basename={import.meta.env.BASE_URL.replace(/\/$/, "")}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <AppShell />
    </BrowserRouter>
  );
}
