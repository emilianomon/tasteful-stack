import { z } from 'zod';

export const pageSize = () => {
  const result = z.coerce.number().min(1).max(100).default(10)
    .describe('The page size.');

  return result;
};
