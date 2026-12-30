// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom';

// @testing-library/react is supposed to auto-register `afterEach(cleanup)`
// when it detects a global test-framework `afterEach` — which both Jest and
// Vitest (with `test.globals: true`) expose — but relying on the bare
// global here didn't reliably clean up between tests (a setup file runs
// before Vitest's globals injection is guaranteed to be live at module
// evaluation time). Importing afterEach directly from vitest sidesteps
// that ambiguity entirely.
import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';
afterEach(cleanup);

// jsdom has no matchMedia, which ThemeContext reads for the OS preference.
// "No match" everywhere means: no light preference, motion not reduced.
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: (query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  }),
});

// jsdom logs "Not implemented" for scrollTo, which ScrollToTop calls on every
// route change.
window.scrollTo = () => {};
