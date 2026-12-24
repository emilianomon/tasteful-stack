class LocaleService {

  public readonly fallback: 'enUs' | 'ptBr' | 'esEs' = 'enUs';

  public readonly codes: ReadonlyArray<'enUs' | 'ptBr' | 'esEs'> = [
    'enUs',
    'ptBr',
    'esEs',
  ];

  public resolveHtmlLang(code: 'enUs' | 'ptBr' | 'esEs') {
    switch(code) {
      case 'ptBr':
        return 'pt-BR';
      case 'esEs':
        return 'es-ES';
      case 'enUs':
        return 'en';
    }
  }

}

const service = new LocaleService();

export { service as LocaleService };
