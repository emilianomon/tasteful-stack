import { z } from 'zod';

export const number = () => {
  const result = z.number().positive();

  return result;
};
