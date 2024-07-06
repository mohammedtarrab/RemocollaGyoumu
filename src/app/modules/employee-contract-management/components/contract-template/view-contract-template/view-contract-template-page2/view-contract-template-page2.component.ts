import { Component } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { availableRoutes } from 'src/app/core/constants/routes';
import { ContractTemplateService } from 'src/app/modules/employee-contract-management/services/contract-template.service';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { ContractTemplateComponent } from '../../contract-template.component';

@Component({
  selector: 'app-view-contract-template-page2',
  templateUrl: './view-contract-template-page2.component.html',
  styleUrls: ['./view-contract-template-page2.component.scss'],
})

/**
 * This component responsible for viewing the second page details of the contract template
 */
export class ViewContractTemplatePage2Component extends ContractTemplateComponent {
  public accessTranslation = availableRoutes.employeeContractManagement + '.' + availableRoutes.contractTemplate;
  public templateFormGroup2: UntypedFormGroup;
  public editUrl =
    'layout/' +
    availableRoutes.employeeContractManagement +
    '/' +
    availableRoutes.contractTemplate +
    '/' +
    availableRoutes.editContractTemplate +
    '/' +
    availableRoutes.editContractTemplatePage2;

  constructor(
    private router: Router,
    public contractTemplateService: ContractTemplateService,
    public translate: TranslateService,
    subDilog: DialogService
  ) {
    super(subDilog, contractTemplateService);
  }

  /**
   * this method responsible for scrolling to the top when the page loads.
   */
  ngAfterViewInit(): void {
    try {
      const element = document.getElementById('main');
      element.scrollTo(0, 0);
    } catch (err) {}
  }

  /**
   * Navigates to the previous page of the contract template.
   */
  public prevPage() {
    this.router.navigate([`layout/${availableRoutes.employeeContractManagement}/${availableRoutes.contractTemplate}`], {
      queryParamsHandling: 'merge',
    });
  }

  /**
   * Navigates to the edit page of the contract template if it is not an old template.
   */
  public editPage(): void {
    if (this.isOld) return;
    this.router.navigate([this.editUrl], { queryParamsHandling: 'merge' });
  }

  /**
   * Checks if the current language is Japanese.
   * @returns {boolean} - True if the current language is Japanese, otherwise false.
   */
  public checkLang(): boolean {
    return this.translate.currentLang === 'jp';
  }
}
