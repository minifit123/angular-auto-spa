import { HttpInterceptorFn } from '@angular/common/http';

const BASE_URL = 'http://localhost:3000';

export const apiInterceptor: HttpInterceptorFn = (req, next) => {
  if (/^https?:\/\//i.test(req.url)) {
    return next(req);
  }

  const normalizedPath = req.url.replace(/^\/+/, '');
  const apiReq = req.clone({
    url: `${BASE_URL}/${normalizedPath}`,
  });

  return next(apiReq);
};
