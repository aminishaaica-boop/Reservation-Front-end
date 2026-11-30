import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const token = sessionStorage.getItem('token');

  // add the token to every request
  let request = req;
  if (token) {
    request = req.clone({
      setHeaders: { Authorization: 'Bearer ' + token }
    });
  }

  // if the token expired (401), go back to the user page
  return next(request).pipe(
    catchError((error) => {
      if (error.status === 401 && token) {
        sessionStorage.clear();
        router.navigate(['/user']);
      }
      return throwError(() => error);
    })
  );
};