type Shortcut = {
  callback: () => void;
  event: KeyboardEvent;
  keys: string | Array<string>;
};

class WindowUtil {

  public static onShortcut(input: Shortcut): void;
  public static onShortcut(event: KeyboardEvent, keys: string | Array<string>, callback: () => void): void;
  public static onShortcut(
    input: Shortcut | KeyboardEvent,
    keys?: string | Array<string>,
    callback?: () => void,
  ): void {
    const resolved = 'event' in input
      ? input
      : { callback, event: input, keys };

    if(!resolved.callback || resolved.keys === undefined) {
      throw new Error('Shortcut keys and a callback are required.');
    }

    const event = resolved.event;

    if(event.defaultPrevented) {
      return;
    }

    const activeElement = document.activeElement;

    if(activeElement?.closest('[contenteditable], input, select, textarea')) {
      return;
    }

    if(typeof resolved.keys === 'string') {
      const matches = event.key.toLowerCase() === resolved.keys.toLowerCase()
        && !event.metaKey
        && !event.ctrlKey
        && !event.shiftKey
        && !event.altKey;

      if(!matches) {
        return;
      }
    } else {
      const normalized = resolved.keys.map((item) => {
        const key = item.toLowerCase();
        return key;
      });
      const key = normalized.find((item) => {
        const isKey = !['alt', 'ctrl', 'meta', 'mod', 'shift'].includes(item);
        return isKey;
      });

      if(!key || event.key.toLowerCase() !== key) {
        return;
      }

      const wantsMod = normalized.includes('mod');
      const wantsMeta = normalized.includes('meta');
      const wantsCtrl = normalized.includes('ctrl');
      const wantsShift = normalized.includes('shift');
      const wantsAlt = normalized.includes('alt');

      if(wantsMod && !event.metaKey && !event.ctrlKey) {
        return;
      }

      if(!wantsMod && event.metaKey !== wantsMeta) {
        return;
      }

      if(!wantsMod && event.ctrlKey !== wantsCtrl) {
        return;
      }

      if(event.shiftKey !== wantsShift || event.altKey !== wantsAlt) {
        return;
      }
    }

    event.preventDefault();
    resolved.callback();
  }

}

export { WindowUtil };
