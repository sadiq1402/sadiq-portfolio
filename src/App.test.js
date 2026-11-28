import React from "react";
import ReactDOM from "react-dom";
import App from "./App";

Object.defineProperty(window, "matchMedia", {
  writable: true,
  // a plain function: CRA's resetMocks would wipe a jest.fn implementation before the test runs
  value: query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false
  })
});

it("renders without crashing", () => {
  const div = document.createElement("div");
  ReactDOM.render(<App />, div);
  ReactDOM.unmountComponentAtNode(div);
});
