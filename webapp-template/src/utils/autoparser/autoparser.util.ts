export class AutoparserUtil {

  public static dates(value: unknown) {
    if(typeof value !== 'object' || value === null) {
      return value;
    }

    const serialized = JSON.stringify(value);
    const parsed: unknown = JSON.parse(serialized, (_key, value) => {
      if(typeof value !== 'string') {
        return value;
      }
      if(value.split(':').length !== 3 || value.split('-').length !== 3) {
        return value;
      }

      const date = new Date(value);
      const parsedValue = Number.isNaN(date.getTime())
        ? value
        : date;

      return parsedValue;
    });

    return parsed;
  }

}
