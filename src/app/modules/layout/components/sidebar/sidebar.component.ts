import { OnDestroy, ViewChild, OnInit, Output, AfterViewInit, EventEmitter, ElementRef } from '@angular/core';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';
import { permissionsValues } from 'src/app/core/constants/permissions';
import { AuthenticationService } from 'src/app/core/services/authentication.service';
import { availableRoutes, routes } from '../../../../core/constants/routes';
import { IRoute } from 'src/app/core/interfaces/routes.interface';
/** Responsible for viewing the app sections and sub-sections. */
@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss'],
})
export class SidebarComponent implements OnDestroy, OnInit, AfterViewInit {
  @Output() getSidebarDrawer = new EventEmitter<any>();
  @ViewChild('searchInput') searchInput: ElementRef;
  @ViewChild('drawer') drawer;

  accessTranslation = availableRoutes.sidebar;
  isShowing: boolean = false;
  active: string = 'allModules';
  routes: IRoute[] = routes;
  sidenavInit = false;
  permissions?: string[];
  subscription: Subscription;
  hasPermissions: boolean = false;

  constructor(
    private router: Router,
    private auth: AuthenticationService,
    public translate: TranslateService
  ) {}

  ngOnInit(): void {
    /** Subscribes to the user observable to get user permissions. */
    this.subscription = this.auth.user.subscribe(us => {
      if (us) {
        this.permissions = us.permissions;
        this.routes.map(r => {
          if (this.permissions?.indexOf(r.needed_permission) !== -1) r.hasPermission = true;
          else r.hasPermission = false;
          r.children.map(ch => {
            if (ch && ch.needed_permission) {
              if (this.auth.atLeastPermission(ch.needed_permission || [])) ch.hasPermission = true;
              else ch.hasPermission = false;
            } else ch.hasPermission = true;
            return ch;
          });
          return r;
        });
        this.permissions = us.permissions;
      } else {
        this.permissions = [];
      }
    });
  }

  /**
   * Lifecycle hook that is called after the view has been initialized.
   * Emits the drawer reference to the parent component using the event emitter.
   */
  ngAfterViewInit(): void {
    this.getSidebarDrawer.emit(this.drawer);
  }

  /**
   * Checks whether the user has a specific permission, used in parent modules sections for view needs.
   * @param {permissionsValues} value - The permission value to check.
   * @returns {boolean} - True if the user has the permission, false otherwise.
   */
  checkPermission(value: permissionsValues) {
    if (!value) return true;
    if (this.permissions?.indexOf(value) !== -1) return true;
    return false;
  }

  /**
   * Checks whether the user has at least one of the specified permissions, used in the children of modules sections for view needs.
   * @param {permissionsValues[]} values - The array of permission values to check.
   * @returns {boolean} - True if the user has at least one of the permissions, false otherwise.
   */
  checkPermissionChild(values: permissionsValues[]) {
    if (values) return this.auth.atLeastPermission(values);
    else return true;
  }

  /**
   * Checks whether the current route matches the provided URL to move you there and expand the module section.
   * @param {string} url - The URL to check against the current route.
   * @returns {boolean} - True if the current route matches the provided URL, false otherwise.
   */
  checkRoute(url: string) {
    const currentUrl = this.router.url.split('?')[0];
    if (currentUrl.includes(url)) return true;
    return false;
  }

  /**
   * Toggles the visibility of the sidebar.
   * Sets the sidenavInit flag to true when toggling.
   * @returns {void}
   */
  flipShow(): void {
    this.sidenavInit = true;
    this.isShowing = !this.isShowing;
  }

  /**
   * Resets the search input value in the sidebar.
   * @returns {void}
   */
  reset(): void {
    this.searchInput.nativeElement.value = '';
  }

  /**
   * Lifecycle hook that is called when the component is about to be destroyed.
   * Unsubscribes from the user observable to prevent memory leaks.
   */
  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
