import { z } from 'zod';

export const empty = () => {
  const result = z.object({
    message: z.string(),
  });

  return result;
};
