import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { APP_ENV } from '../tokens/app-env.token';

const IS_ABSOLUTE_URL = /^https?:\/\//i;

export const apiBaseUrlInterceptor: HttpInterceptorFn = (req, next) => {
  if (IS_ABSOLUTE_URL.test(req.url)) {
    return next(req);
  }

  const { apiBaseUrl } = inject(APP_ENV);
  const normalizedBaseUrl = apiBaseUrl.endsWith('/') ? apiBaseUrl.slice(0, -1) : apiBaseUrl;
  const normalizedPath = req.url.startsWith('/') ? req.url : `/${req.url}`;

  return next(req.clone({ url: `${normalizedBaseUrl}${normalizedPath}` }));
};
