import { z } from 'zod';

export const datetime = () => {
  const result = z.coerce.date();

  return result;
};
