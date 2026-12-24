import { z } from 'zod';

export const id = () => {
  const result = z.uuid();

  return result;
};
