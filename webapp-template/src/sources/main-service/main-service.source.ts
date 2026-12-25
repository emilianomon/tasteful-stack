import { env } from '@self/consts';
import Axios, {
  type AxiosError,
  type AxiosRequestConfig,
  type AxiosResponse,
  type CancelTokenSource,
} from 'axios';
import qs from 'qs';

type MainServiceRequestConfig = AxiosRequestConfig & {
  signal?: AbortSignal;
};

type PromiseWithCancel<T> = Promise<T> & {
  cancel: () => void;
};

const axiosInstance = Axios.create({
  baseURL: env.VITE_MAIN_SERVICE_URL,
});

axiosInstance.interceptors.request.use((config) => {
  const headers = Axios.AxiosHeaders.from(config.headers);

  if(config.data instanceof FormData) {
    headers.delete('Content-Type');
  } else if(!headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  config.headers = headers;
  return config;
});

axiosInstance.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError) => {
    const rejected = Promise.reject(error);
    return rejected;
  },
);

export type ErrorType<Error> = AxiosError<Error>;
export type BodyType<BodyData> = BodyData;

export function mainServiceInstance<T>(
  config: MainServiceRequestConfig,
  options?: AxiosRequestConfig,
) {
  const source: CancelTokenSource = Axios.CancelToken.source();
  const requestConfig: AxiosRequestConfig = {
    ...config,
    ...options,
    cancelToken: source.token,
    paramsSerializer: (params) => {
      const serialized = qs.stringify(params, {
        arrayFormat: 'repeat',
      });
      return serialized;
    },
  };

  const request = axiosInstance<T>(requestConfig).then(({ data }) => data);
  const promise: PromiseWithCancel<T> = Object.assign(request, {
    cancel: () => {
      source.cancel('The request was cancelled by the user.');
    },
  });

  return promise;
}
