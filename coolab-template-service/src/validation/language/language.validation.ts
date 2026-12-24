import { z } from 'zod';

export const language = () => {
  const result = z.enum([
    'enUs',
    'esEs',
    'ptBr',
  ]);

  return result;
};
