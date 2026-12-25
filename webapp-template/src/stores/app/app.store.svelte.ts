import { Context } from '@self/abstractions';
import { LocaleService } from '@self/services';

type State = {
  locale: 'enUs' | 'ptBr' | 'esEs';
  theme: 'light' | 'dark';
};

class AppStore extends Context {

  public readonly supportedLocales = LocaleService.codes;

  public state = this.createPersistedState<State>({
    initialData: {
      locale: LocaleService.fallback,
      theme: window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light',
    },
    persistence: {
      key: 'coolab-template-webapp:AppStore',
      lifetime: 'root',
      storage: localStorage,
    },
  });

  public constructor() {
    super();
    $effect.root(() => {
      $effect(() => {
        document.documentElement.lang = LocaleService.resolveHtmlLang(this.state.data.locale);
        document.documentElement.classList.remove('light', 'dark');
        document.documentElement.classList.add(this.state.data.theme);
      });
    });
  }

  public toggleTheme() {
    const theme = this.state.data.theme === 'light'
      ? 'dark'
      : 'light';
    this.state.data.theme = theme;
  }

}

const store = new AppStore();

export { store as AppStore };
