import { z } from 'zod';

export const email = () => {
  const result = z.email().toLowerCase();

  return result;
};
