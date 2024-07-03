import { Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { availableRoutes } from 'src/app/core/constants/routes';
import { ContractTemplateService } from 'src/app/modules/employee-contract-management/services/contract-template.service';
import { EditContractTemplateService } from '../../edit-contract-template/edit-contract-template.service';
/**
 * Component for previewing the second page details of the contract template.
 */
@Component({
  selector: 'app-preview-contract-template-page2',
  templateUrl: './preview-contract-template-page2.component.html',
  styleUrls: ['./preview-contract-template-page2.component.scss'],
})
export class PreviewContractTemplatePage2Component implements OnInit {
  public accessTranslation = availableRoutes.employeeContractManagement + '.' + availableRoutes.contractTemplate;
  private viewTemplateUrl =
    'layout/' + availableRoutes.employeeContractManagement + '/' + availableRoutes.contractTemplate;

  constructor(
    private location: Location,
    private router: Router,
    public editContractTemplateService: EditContractTemplateService,
    public contractTemplateService: ContractTemplateService,
    public translate: TranslateService
  ) {}

  ngOnInit(): void {
    this.checkPageData();
  }

  ngAfterViewInit(): void {
    try {
      const element = document.getElementById('main');
      element.scrollTo(0, 0);
    } catch (err) {}
  }
  /**
   * Closes the current view and navigates back to the previous location in the browser's history.
   */
  public close(): void {
    this.location.back();
  }

  /**
   * Checks whether the page data is available. If not, navigates to the view template page.
   */
  public checkPageData(): void {
    if (!this.editContractTemplateService.contractTemplateData) {
      this.router.navigate([this.viewTemplateUrl]);
    }
  }

  /**
   * Checks the current language and returns a boolean indicating if it is Japanese ('jp').
   * @returns {boolean}
   */
  public checkLang(): boolean {
    return this.translate.currentLang === 'jp';
  }
}
