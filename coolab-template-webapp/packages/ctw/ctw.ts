type TwReturnType = ReturnType<typeof ctw>;
export type CtwCallback<Args extends Array<unknown> = Array<unknown>> = (
  ...args: Args
) => TwReturnType;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type CtwStyles = Record<string, TwReturnType | CtwCallback<Array<any>>>;

export function ctw(
  classes: TemplateStringsArray | string,
  ...values: Array<string | number | boolean | null | undefined>
) {
  if(typeof classes === 'string') {
    const className = [classes, ...values]
      .filter((value) => {
        const isClass = typeof value === 'string' || typeof value === 'number';
        return isClass;
      })
      .join(' ')
      .trim();

    return className;
  }

  const className = classes.reduce((accumulator, part, index) => {
    const value = values[index];
    const interpolation = typeof value === 'string' || typeof value === 'number'
      ? value
      : '';
    const combinedClassName = accumulator + part + interpolation;
    return combinedClassName;
  }, '').trim();

  return className;
}
