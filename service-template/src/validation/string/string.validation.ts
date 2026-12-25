import { z } from 'zod';

export const string = () => {
  const result = z.string().trim();

  return result;
};
