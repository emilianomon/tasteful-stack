type TwReturnType = ReturnType<typeof ctw>;

export type CtwCallback<Args extends Array<unknown> = Array<unknown>> = (
  ...args: Args
) => TwReturnType;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type CtwStyles = Record<string, TwReturnType | CtwCallback<Array<any>>>;

type CtwValue = string | number | boolean | null | undefined;

export const ctw = (
  classes: TemplateStringsArray | string,
  ...values: Array<CtwValue>
): string => {
  if(typeof classes === 'string') {
    return [classes, ...values]
      .filter((v) => typeof v === 'string' || typeof v === 'number')
      .join(' ')
      .trim();
  }
  return classes
    .reduce((acc, part, index) => acc + part + (values[index] ?? ''), '')
    .trim();
};
