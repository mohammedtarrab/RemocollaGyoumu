import { Component, OnInit, OnDestroy } from '@angular/core';
import { availableRoutes } from 'src/app/core/constants/routes';
import { CompanyDetailsCardService } from '../../../services/company-details-card.service';
import { CompanyDetails } from '../../../interfaces/companyDetails.interface';
import { Subscription } from 'rxjs';
import { WindowService } from 'src/app/shared/services/window.service';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-company-details-card',
  templateUrl: './company-details-card.component.html',
  styleUrls: ['./company-details-card.component.scss'],
})
/**
 * this component is responsible for viewing company details data
 */
export class CompanyDetailsCardComponent implements OnInit, OnDestroy {
  public editMode: boolean = false;
  public accessTranslation = availableRoutes.companyDetailsManagement + '.' + availableRoutes.companyDetails;
  public companyDetails: CompanyDetails;
  private sub1: Subscription;
  private sub2: Subscription;
  constructor(
    private companyDetailsCardService: CompanyDetailsCardService,
    private windowService: WindowService,
    public translate: TranslateService
  ) {}

  ngOnInit(): void {
    // the following code subscribe on every edit mode change and assign it to editMode property
    this.sub1 = this.companyDetailsCardService.editMode.subscribe(res => (this.editMode = res));
    // the following code subscribe on every company details data change and assign it to companyDetails property to view the data
    this.sub2 = this.companyDetailsCardService.companyDetails.subscribe(res => {
      this.companyDetails = res;
    });
    // the following code gets all the prefecture by calling getPrefecture API
    this.windowService.getPrefecture();
  }

  /**
   * this method is responsible for opening the edit mode by emitting true value into editMode subject
   */
  openEditMode() {
    this.companyDetailsCardService.editMode.next(true);
  }

  // the following code unsubscribe all the subscription that we stored in our local variables
  ngOnDestroy(): void {
    this.sub1.unsubscribe();
    this.sub2.unsubscribe();
  }
}
