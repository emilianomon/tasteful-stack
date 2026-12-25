import z from 'zod';

export const env = z.object({
  VITE_ENVIRONMENT: z.enum([
    'local',
    'development',
    'production',
  ]),
  VITE_MAIN_SERVICE_URL: z.string(),
}).parse(import.meta.env);
