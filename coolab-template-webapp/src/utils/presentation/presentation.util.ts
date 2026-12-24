export class PresentationUtil {

  public static nameToInitials(value: string) {
    const parts = value.trim().split(/\s+/);
    const first = parts[0] ?? '';

    if(!first) {
      return '';
    }

    let letters = first.slice(0, 2);

    if(parts.length > 1) {
      const last = parts.at(-1) ?? '';
      letters = `${first.charAt(0)}${last.charAt(0)}`;
    }

    const result = letters.toUpperCase();
    return result;
  }

  public static normalizeSearchValue(input: string) {
    const normalized = input
      .normalize('NFD')
      .replace(/\p{Diacritic}/gu, '')
      .toLowerCase();

    return normalized;
  }

}
