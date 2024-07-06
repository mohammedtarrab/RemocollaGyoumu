import { NoopScrollStrategy } from '@angular/cdk/overlay';
import { Component, Input, OnDestroy, OnInit, ViewChild, Inject } from '@angular/core';
import { DateAdapter } from '@angular/material/core';
import { MatDialog } from '@angular/material/dialog';
import { TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';
import { User } from 'src/app/core/classes/user.class';
import { AuthenticationService } from 'src/app/core/services/authentication.service';
import { ChangePasswordDialogComponent } from '../change-password-dialog/change-password-dialog.component';
import { DOCUMENT } from '@angular/common';
/** Component for showing user profile in the navbar and do the basic actions like logout from the app */
@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss'],
})
export class ProfileComponent implements OnInit, OnDestroy {
  @ViewChild('profileDialog') profileDialog;
  @ViewChild('changePasswordDialog') changePasswordDialog;
  @Input('showLogout') showLogout: boolean;

  private userSub: Subscription;
  private profileDialogRef;
  public profile: User;
  public opened: boolean = false;
  public selectedLang: string;

  constructor(
    private userService: AuthenticationService,
    private dialog: MatDialog,
    private translate: TranslateService,
    private dateAdapter: DateAdapter<Date>,
    private auth: AuthenticationService,
    @Inject(DOCUMENT) private document: Document
  ) {}

  ngOnInit(): void {
    this.profile = this.userService.user.getValue();
    this.userSub = this.userService.user.subscribe(user => {
      this.profile = user;
    });

    this.selectedLang = this.translate.currentLang;
  }

  logout() {
    this.userService.logout();
    this.profileDialogRef.close();
  }

  ngOnDestroy(): void {
    this.userSub.unsubscribe();
  }

  changeLanguage(lang: string) {
    this.translate.use(lang);
    localStorage.setItem('lang', lang);
    if (lang == 'en') this.document.documentElement.lang = 'en';
    else {
      this.document.documentElement.lang = 'ja';
    }
  }

  openProfile() {
    this.profileDialogRef = this.dialog.open(this.profileDialog, {
      width: '300px',
      height: '400px',
      panelClass: 'custom-dialog-container',
      position: {
        top: '80px',
        right: '20px',
      },
      backdropClass: 'profile-backdrop',
      scrollStrategy: new NoopScrollStrategy(),
    });
  }

  openChangePassword() {
    this.dialog.open(ChangePasswordDialogComponent, {
      width: '400px',
      height: '300px',
      scrollStrategy: new NoopScrollStrategy(),
    });
  }
}
