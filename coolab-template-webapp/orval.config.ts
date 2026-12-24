import dotenv from 'dotenv';
import { defineConfig } from 'orval';

const dotenvResult = dotenv.config({
  path: `.env.${process.env.NODE_ENV}`,
});

if(dotenvResult.error) {
  throw dotenvResult.error;
}

const mainServiceUrl = process.env.VITE_MAIN_SERVICE_URL;

if(!mainServiceUrl) {
  throw new TypeError('VITE_MAIN_SERVICE_URL is required.');
}

const mainServiceOpenapiUrl = `${mainServiceUrl}/openapi`;

export default defineConfig({
  'main-service-schemas': {
    input: {
      target: mainServiceOpenapiUrl,
    },
    output: {
      client: 'zod',
      fileExtension: '.zod.ts',
      mode: 'single',
      target: 'src/sources/main-service/main-service.schemas.ts',
    },
  },
  'main-service-types': {
    input: {
      target: mainServiceOpenapiUrl,
    },
    output: {
      client: 'axios',
      mode: 'single',
      override: {
        mutator: {
          name: 'mainServiceInstance',
          path: 'src/sources/main-service/main-service.source.ts',
        },
      },
      target: 'src/sources/main-service/main-service.types.ts',
      tsconfig: './tsconfig.app.json',
    },
  },
});
