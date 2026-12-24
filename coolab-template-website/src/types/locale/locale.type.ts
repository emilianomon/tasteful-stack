export type LocaleCode = 'enUs' | 'ptBr' | 'esEs';

export type Locale = Record<LocaleCode, object>;

export type Theme = 'light' | 'dark';

export type ThemePreference = Theme | 'system';

export type Preferences = {
  locale: LocaleCode;
  theme: ThemePreference;
};
