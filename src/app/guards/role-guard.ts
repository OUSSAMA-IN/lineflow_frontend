import { CanActivateFn } from '@angular/router';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { Auth } from '../services/auth';

export const roleGuard: CanActivateFn = (route, state) => {
  const auth = inject(Auth);
  const router = inject(Router);
  const role = auth.getRole();
  const rolesPermitidos = route.data['roles'];
  if (rolesPermitidos.includes(role)) {
    return true;
  }
  if (role === 'Administrador') {
    return router.createUrlTree(['/admin']);
  }
  if (role === 'Tecnico') {
    return router.createUrlTree(['/tecnico']);
  }
  if (role === 'Comercial') {
    return router.createUrlTree(['/comercial']);
  }
  return router.createUrlTree(['/login']);

};
