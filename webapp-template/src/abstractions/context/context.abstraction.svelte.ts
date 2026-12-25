import { AutoparserUtil, DataUtil } from '@self/utils';

type Persistence = {
  key: string;
  lifetime?: 'component' | 'root';
  storage: Storage;
};

export abstract class Context {

  protected createState<T extends object>(initialData: T) {
    const backup = DataUtil.clone(initialData);
    const data = $state(DataUtil.clone(initialData));

    function set(toSet: T) {
      Object.assign(data, DataUtil.clone(toSet));
    }

    function reset() {
      set(backup);
    }

    function batch(callback: (current: T) => undefined) {
      const snapshot = DataUtil.clone(data);
      callback(snapshot);
      set(snapshot);
    }

    const mapped = {
      batch,
      data,
      reset,
    };

    return mapped;
  }

  protected createPersistedState<T extends object>({ initialData, persistence }: {
    initialData: T;
    persistence: Persistence;
  }) {
    const current = this.createState(initialData);

    const storage = persistence.storage;
    let storageResult: string | null = null;

    try {
      storageResult = storage.getItem(persistence.key);
    } catch {
      // Storage is unavailable. The state will use only in-memory data.
    }

    let storedData = storageResult ?? undefined;

    if(storageResult) {
      try {
        const parsedResult = AutoparserUtil.dates(JSON.parse(storageResult));

        if(typeof parsedResult === 'object' && parsedResult !== null && !Array.isArray(parsedResult)) {
          const persistedEntries = Object.entries(parsedResult)
            .filter(([key]) => {
              const isKnown = Object.hasOwn(initialData, key);
              return isKnown;
            });
          const saved = Object.fromEntries(persistedEntries);
          Object.assign(current.data, saved);
        }
      } catch {
        // eslint-disable-next-line no-console
        console.error(`Error parsing data from the storage from key ${persistence.key}`);
      }
    }

    function persist() {
      const data = $state.snapshot(current.data);
      const dataStr = JSON.stringify(data);

      if(dataStr === storedData) {
        return;
      }

      try {
        storage.setItem(persistence.key, dataStr);
        storedData = dataStr;
      } catch {
        // Storage is unavailable. The state will keep its current data.
      }
    }

    if(persistence.lifetime === 'root') {
      $effect.root(() => {
        $effect(persist);
      });
    } else {
      $effect(persist);
    }

    return current;
  }
}
