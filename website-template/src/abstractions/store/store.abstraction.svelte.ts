type Snapshot<T> = ReturnType<typeof $state.snapshot<T>>;

export abstract class Store<TState extends object> {
  public state: TState;
  private initialState: TState;
  private storageKey: string;

  constructor(initialState: TState, options: {
    storage?: Storage;
  } = {}) {
    this.state = $state(initialState);
    this.initialState = structuredClone(initialState);
    this.storageKey = `store-${this.constructor.name}`;

    if(options.storage) {
      const saved = this.readSavedState(options.storage);

      if(saved) {
        Object.assign(this.state, saved);
      }

      this.subscribe((state) => {
        options.storage?.setItem(this.storageKey, JSON.stringify(state));
      });
    }
  }

  public reset() {
    Object.assign(this.state, structuredClone(this.initialState));
  }

  public set(state: Partial<TState>) {
    Object.assign(this.state, state);
  }

  public subscribe(run: (state: Snapshot<TState>) => void) {
    return $effect.root(() => {
      $effect(() => {
        run($state.snapshot(this.state));
      });
    });
  }

  private readSavedState(storage: Storage) {
    const savedString = storage.getItem(this.storageKey);

    if(!savedString) {
      return undefined;
    }

    try {
      const saved: unknown = JSON.parse(savedString);

      if(saved && typeof saved === 'object') {
        return saved;
      }
    } catch {
      return undefined;
    }

    return undefined;
  }
}
