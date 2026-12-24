import axios, { type AxiosInstance, type RawAxiosRequestHeaders } from 'axios';

type Params = {
  baseURL?: string;
  headers?: RawAxiosRequestHeaders;
  timeout?: number;
};

export abstract class HTTPClient {

  private readonly _instance: AxiosInstance;

  protected constructor(params: Params) {
    this._instance = axios.create({
      baseURL: params.baseURL,
      headers: params.headers,
      timeout: params.timeout,
    });
  }

  protected get instance() {
    return this._instance;
  }

}
