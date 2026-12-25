function addEventListener() {}

function addListener() {}

function dispatchEvent() {
  return false;
}

function matchMedia(query: string): MediaQueryList {
  const result = {
    addEventListener,
    addListener,
    dispatchEvent,
    matches: false,
    media: query,
    onchange: null,
    removeEventListener,
    removeListener,
  };

  return result;
}

function removeEventListener() {}

function removeListener() {}

Object.defineProperty(window, 'matchMedia', {
  configurable: true,
  value: matchMedia,
});

Object.defineProperty(globalThis, 'ResizeObserver', {
  configurable: true,
  value: class {
    disconnect() {}
    observe() {}
    unobserve() {}
  },
});
