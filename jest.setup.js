// 🧪 Configuración global de Jest
import "@testing-library/jest-dom";

// ✅ Mock de ToastMensaje (para evitar errores en los tests que usan ToastProvider)
jest.mock("./src/components/ToastMensaje", () => () => (
  <div data-testid="toast-mensaje" />
));

// ✅ Polyfill de TextEncoder / TextDecoder (soluciona el error "TextEncoder is not defined")
import { TextEncoder, TextDecoder } from "util";
global.TextEncoder = TextEncoder;
global.TextDecoder = TextDecoder;

// ✅ Mock de matchMedia (necesario para componentes que usan Bootstrap o media queries)
if (!window.matchMedia) {
  window.matchMedia = () => ({
    matches: false,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  });
}

// ✅ Mock de localStorage (para tests que lo usan)
const localStorageMock = (() => {
  let store = {};
  return {
    getItem: (key) => store[key] || null,
    setItem: (key, value) => (store[key] = String(value)),
    removeItem: (key) => delete store[key],
    clear: () => (store = {}),
  };
})();
Object.defineProperty(window, "localStorage", { value: localStorageMock });

// ✅ Mock de alert (evita que los tests se detengan por alertas del navegador)
window.alert = jest.fn();
