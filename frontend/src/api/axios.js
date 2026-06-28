import axios from 'axios';
import { config } from '../config/config.js';

const DEFAULT_HEADERS = {
  'Content-Type': 'application/json',
};

const normalizeApiError = (error, source = 'unknown') => {
  const status = error?.response?.status ?? null;
  const data = error?.response?.data ?? null;
  const message =
    data?.message ||
    data?.error ||
    error?.message ||
    `Unexpected API error from ${source}`;

  return {
    message,
    status,
    source,
    code: error?.code || null,
    details: data,
    isNetworkError: !error?.response,
  };
};

const attachInterceptors = (client, source) => {
  client.interceptors.request.use(
    (requestConfig) => {
      const token = localStorage.getItem('token');
      if (token) {
        requestConfig.headers.Authorization = `Bearer ${token}`;
      }

      requestConfig.headers['X-App-Name'] = config.app.name;
      requestConfig.headers['X-App-Version'] = config.app.version;
      return requestConfig;
    },
    (error) => Promise.reject(normalizeApiError(error, source))
  );

  client.interceptors.response.use(
    (response) => response,
    (error) => Promise.reject(normalizeApiError(error, source))
  );
};

export const backendApi = axios.create({
  baseURL: config.backend.baseUrl,
  timeout: config.app.apiTimeout,
  headers: DEFAULT_HEADERS,
});

export const externalApi = axios.create({
  timeout: config.app.apiTimeout,
  headers: DEFAULT_HEADERS,
});

attachInterceptors(backendApi, 'backend');
attachInterceptors(externalApi, 'external');

export const withApiErrorHandling = async (apiCall) => {
  try {
    return await apiCall();
  } catch (error) {
    throw error?.message ? error : normalizeApiError(error);
  }
};

export { normalizeApiError };
