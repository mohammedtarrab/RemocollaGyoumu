import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router, UrlTree } from '@angular/router';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map, take } from 'rxjs/operators';
import { AuthenticationService } from '../services/authentication.service';
import { availableRoutes } from '../constants/routes';
/**
 * Angular route guard that implements the CanActivate interface to control access to routes based on user authentication status and permissions.
 */
@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {
  constructor(
    private authenticationService: AuthenticationService,
    private router: Router
  ) {}

  /**
   * Method to determine whether a route can be activated based on user authentication and permissions.
   * @param {ActivatedRouteSnapshot} route - The activated route snapshot.
   * @param {RouterStateSnapshot} router - The router state snapshot.
   * @return {boolean | UrlTree | Promise<boolean | UrlTree> | Observable<boolean | UrlTree>} The result indicating if the route can be activated.
   */
  canActivate(
    route: ActivatedRouteSnapshot,
    router: RouterStateSnapshot
  ): boolean | UrlTree | Promise<boolean | UrlTree> | Observable<boolean | UrlTree> {
    return this.authenticationService.user.pipe(
      take(1),
      map(user => {
        const isAuth = !!user;
        if (
          router.url.includes('/login') ||
          router.url.includes('/reset-password') ||
          router.url.includes('/forgot-password')
        ) {
          if (isAuth) {
            const url = this.authenticationService.determineDirect(user.permissions);
            if (url) return this.router.createUrlTree([`/${availableRoutes.layout}/${url}`]);
            else this.authenticationService.closeImpersonate();
          }
          return true;
        } else {
          const check = this.checkUserPermission(route, user?.permissions);
          if (isAuth && check) {
            return true;
          } else if (isAuth && !check) {
            const newDirect = this.authenticationService.determineDirect(user.permissions);
            if (!newDirect) {
              this.authenticationService.logout();
              return true;
            } else {
              this.router.navigate(['/layout/' + newDirect]);
              return true;
            }
          }
          this.authenticationService.logout();
          return true;
        }
      })
    );
  }

  /**
   * Helper method to check whether the user has the required permission for a specific route.
   * @param {ActivatedRouteSnapshot} route - The activated route snapshot.
   * @param {string[]} permissions - The user's permissions.
   * @return {boolean} Whether the user has the required permission for the route.
   */
  checkUserPermission(route: ActivatedRouteSnapshot, permissions: string[]) {
    const perm = route.data['needed_permission'];
    const array_perm = route.data['array_permissions'];
    if (array_perm && route.data) return this.authenticationService.atLeastPermission(array_perm);
    if (route.data && perm) {
      if (permissions?.indexOf(perm) !== -1) return true;
      return false;
    }
    return true;
  }
}
