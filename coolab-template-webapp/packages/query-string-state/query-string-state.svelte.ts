/* eslint-disable svelte/prefer-svelte-reactivity */
type QueryStringValue = Array<string> | boolean | number | string;

type QueryStringValues = Record<string, QueryStringValue>;

const written = {
  entries: new Map<string, string | null>(),
  pathname: '',
  search: '',
};

const followers = new Set<() => void>();

function normalize(pathname: string) {
  const trimmed = pathname === '/'
    ? pathname
    : pathname.replace(/\/+$/, '');
  const lowered = trimmed.toLowerCase();
  return lowered;
}

function serialize(value: QueryStringValue) {
  const serialized = Array.isArray(value)
    ? value.join(',')
    : String(value);
  return serialized;
}

function parse<T extends QueryStringValues>(defaults: T, searchParams: URLSearchParams) {
  const parsed: QueryStringValues = {};

  for(const [key, fallback] of Object.entries(defaults)) {
    const value = searchParams.get(key);

    if(Array.isArray(fallback)) {
      parsed[key] = value === null
        ? [...fallback]
        : value.split(',').filter(Boolean);
    } else if(value === null) {
      parsed[key] = fallback;
    } else if(typeof fallback === 'number') {
      const number = Number(value);

      parsed[key] = value !== '' && Number.isFinite(number)
        ? number
        : fallback;
    } else if(typeof fallback === 'boolean') {
      parsed[key] = value === 'true' || value === 'false'
        ? value === 'true'
        : fallback;
    } else {
      parsed[key] = value;
    }
  }

  const values = Object.assign({ ...defaults }, parsed);
  return values;
}

function isExternalLocation() {
  const isChanged = written.pathname !== window.location.pathname || written.search !== window.location.search;
  return isChanged;
}

function followLocation() {
  if(isExternalLocation()) {
    written.entries.clear();
    written.pathname = window.location.pathname;
    written.search = window.location.search;
  }
}

function apply() {
  followLocation();

  const url = new URL(window.location.href);

  for(const [key, value] of written.entries) {
    if(value === null) {
      url.searchParams.delete(key);
    } else {
      url.searchParams.set(key, value);
    }
  }

  if(url.search === window.location.search) {
    return;
  }

  written.search = url.search;

  try {
    window.history.replaceState(window.history.state, '', url);
  } catch {
    written.search = window.location.search;
  }
}

function notify() {
  if(!isExternalLocation()) {
    return;
  }

  followLocation();

  for(const follow of followers) {
    follow();
  }
}

if('navigation' in globalThis) {
  window.navigation.addEventListener('currententrychange', notify);
} else {
  const pushState = window.history.pushState.bind(window.history);
  const replaceState = window.history.replaceState.bind(window.history);

  window.history.pushState = (...args: Parameters<typeof pushState>) => {
    pushState(...args);
    notify();
  };
  window.history.replaceState = (...args: Parameters<typeof replaceState>) => {
    replaceState(...args);
    notify();
  };
  window.addEventListener('popstate', notify);
}

export function createQueryStringState<T extends QueryStringValues>(
  params: {
    defaults: T;
    route: `/${string}`;
  },
  options: {
    persist?: boolean;
    persistenceScope?: number | string;
    validate?: (values: T) => boolean;
  } = {},
) {
  const synced = new Map<string, string>();
  const route = normalize(params.route);
  const routeSegments = route.split('/');
  const storageKey = options.persistenceScope === undefined
    ? `query-string-state:${route}`
    : `query-string-state:${route}:${options.persistenceScope}`;

  function isWithinRoute() {
    const segments = normalize(window.location.pathname).split('/');

    if(segments.length !== routeSegments.length) {
      return false;
    }

    const isMatching = routeSegments.every((segment, index) => {
      const isSegmentMatching = segment.startsWith(':')
        ? Boolean(segments[index])
        : segment === segments[index];
      return isSegmentMatching;
    });
    return isMatching;
  }

  function holdsValues(searchParams: URLSearchParams) {
    const isHolding = Object.keys(params.defaults).some(key => searchParams.has(key));
    return isHolding;
  }

  function read() {
    let source = new URLSearchParams(window.location.search);

    if(options.persist && !holdsValues(source)) {
      try {
        source = new URLSearchParams(localStorage.getItem(storageKey) ?? '');
      } catch {}
    }

    const candidate = parse(params.defaults, source);
    const recovered = !options.validate || options.validate(candidate)
      ? candidate
      : parse(params.defaults, new URLSearchParams());
    return recovered;
  }

  const values = $state(read());

  $effect(() => {
    const entries = Object.entries(params.defaults).map(([key, fallback]) => {
      const entry = {
        fallback: serialize(fallback),
        key,
        value: serialize(values[key]),
      };
      return entry;
    });

    if(!isWithinRoute()) {
      return;
    }

    followLocation();

    for(const entry of entries) {
      if(synced.get(entry.key) === entry.value) {
        continue;
      }

      synced.set(entry.key, entry.value);
      written.entries.set(entry.key, entry.value === entry.fallback
        ? null
        : entry.value);
    }

    apply();

    if(!options.persist) {
      return;
    }

    const persisted = new URLSearchParams();

    for(const entry of entries) {
      if(entry.value !== entry.fallback) {
        persisted.set(entry.key, entry.value);
      }
    }

    try {
      if(persisted.size) {
        localStorage.setItem(storageKey, persisted.toString());
      } else {
        localStorage.removeItem(storageKey);
      }
    } catch {}
  });

  $effect(() => {
    function recover() {
      if(!isWithinRoute()) {
        return;
      }

      const searchParams = new URLSearchParams(window.location.search);
      const isRestored = Boolean(options.persist) && !holdsValues(searchParams);
      const recovered = read();

      for(const [key, fallback] of Object.entries(params.defaults)) {
        const value = serialize(recovered[key]);
        synced.set(key, value);

        if(isRestored) {
          written.entries.set(key, value === serialize(fallback)
            ? null
            : value);
        } else {
          written.entries.set(key, searchParams.get(key));
        }
      }

      Object.assign(values, recovered);

      if(isRestored) {
        apply();
      }
    }

    followers.add(recover);

    return () => {
      followers.delete(recover);
    };
  });

  return values;
}
