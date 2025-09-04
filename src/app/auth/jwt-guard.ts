import { CanActivateFn } from '@angular/router';

export const jwtGuard: CanActivateFn = (route, state) => {
  return true;
};
