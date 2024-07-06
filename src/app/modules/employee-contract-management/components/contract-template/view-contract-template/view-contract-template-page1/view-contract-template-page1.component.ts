import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { availableRoutes } from 'src/app/core/constants/routes';
import { ContractTemplateService } from 'src/app/modules/employee-contract-management/services/contract-template.service';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { ContractTemplateComponent } from '../../contract-template.component';

@Component({
  selector: 'app-view-contract-template-page1',
  templateUrl: './view-contract-template-page1.component.html',
  styleUrls: ['./view-contract-template-page1.component.scss'],
})
/**
 * this component responsible for viewing the first page details of the contract template
 */
export class ViewContractTemplatePage1Component extends ContractTemplateComponent {
  public accessTranslation = availableRoutes.employeeContractManagement + '.' + availableRoutes.contractTemplate;
  public editUrl =
    'layout/' +
    availableRoutes.employeeContractManagement +
    '/' +
    availableRoutes.contractTemplate +
    '/' +
    availableRoutes.editContractTemplate +
    '/' +
    availableRoutes.editContractTemplatePage1;
  public nextPageUrl =
    'layout/' +
    availableRoutes.employeeContractManagement +
    '/' +
    availableRoutes.viewContract +
    '/' +
    availableRoutes.viewContractPage2;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    public contractTemplateService: ContractTemplateService,
    public translate: TranslateService,
    Sondialog: DialogService
  ) {
    super(Sondialog, contractTemplateService);
  }

  ngAfterViewInit(): void {
    try {
      const element = document.getElementById('main');
      element.scrollTo(0, 0);
    } catch (err) {}
  }

  /**
   * Navigates to the edit page of the contract template if it is not an old template.
   * @memberof ViewContractTemplatePage1Component
   */
  public editPage(): void {
    if (this.isOld) return;
    this.router.navigate([this.editUrl], { queryParamsHandling: 'merge' });
  }

  /**
   * Navigates to the next page of the contract template.
   * @memberof ViewContractTemplatePage1Component
   */
  public nextPage(): void {
    this.router.navigate([availableRoutes.viewContractTemplatePage2], {
      relativeTo: this.route,
      queryParamsHandling: 'merge',
    });
  }
}
