import { Location } from '@angular/common';
import { Component, OnInit, AfterViewInit } from '@angular/core';
import { Router } from '@angular/router';
import { availableRoutes } from 'src/app/core/constants/routes';
import { ContractTemplateService } from 'src/app/modules/employee-contract-management/services/contract-template.service';
import { EditContractTemplateService } from '../../edit-contract-template/edit-contract-template.service';
import { TranslateService } from '@ngx-translate/core';
/**
 * Component for previewing the first page details of the contract template.
 */
@Component({
  selector: 'app-preview-contract-template-page1',
  templateUrl: './preview-contract-template-page1.component.html',
  styleUrls: ['./preview-contract-template-page1.component.scss'],
})
export class PreviewContractTemplatePage1Component implements OnInit, AfterViewInit {
  public pageData;
  public accessTranslation = availableRoutes.employeeContractManagement + '.' + availableRoutes.contractTemplate;
  private viewTemplateUrl =
    'layout/' + availableRoutes.employeeContractManagement + '/' + availableRoutes.contractTemplate;
  constructor(
    private editContractTemplateService: EditContractTemplateService,
    private location: Location,
    private router: Router,
    public contractTemplateService: ContractTemplateService,
    public translate: TranslateService
  ) {}

  ngAfterViewInit(): void {
    try {
      const element = document.getElementById('main');
      element.scrollTo(0, 0);
    } catch (err) {}
  }

  ngOnInit(): void {
    this.updateData();
    this.checkPageData();
  }

  /**
   * Checks whether the page data is available. If not, navigates to the view template page.
   */
  public checkPageData() {
    if (!this.pageData) {
      this.router.navigate([this.viewTemplateUrl]);
    }
  }

  /**
   * Updates the data for the current page.
   */
  private updateData(): void {
    this.pageData = this.editContractTemplateService.contractTemplateData;
  }

  /**
   * Closes the current view and navigates back to the previous location in the browser's history.
   */
  public close(): void {
    this.location.back();
  }
}
