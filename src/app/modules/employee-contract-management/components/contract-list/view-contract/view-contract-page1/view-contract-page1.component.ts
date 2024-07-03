import { Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { availableRoutes } from 'src/app/core/constants/routes';
import { ChangeContractStatusDialog } from 'src/app/modules/employee-contract-management/dialogs/change-contract-status-dialog/change-contract-status-dialog.component';
import { ViewContractService } from 'src/app/modules/employee-contract-management/services/view-contract.service';
import { DateTranslatePipe } from 'src/app/shared/pipes/dateTranslate.pipe';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { WindowService } from 'src/app/shared/services/window.service';

@Component({
  selector: 'm3-view-contract-page1',
  templateUrl: './view-contract-page1.component.html',
  styleUrls: ['./view-contract-page1.component.scss'],
})

/**
 * this component responsible for viewing first page details of the contract
 */
export class ViewContractPage1Component implements OnInit {
  private id = this.route.snapshot.paramMap.get('id');
  public accessTranslation = availableRoutes.employeeContractManagement + '.' + availableRoutes.contractList;
  public page1Data;
  private date;
  public editUrl =
    'layout/' +
    availableRoutes.employeeContractManagement +
    '/' +
    availableRoutes.contractList +
    '/' +
    availableRoutes.editContract +
    '/' +
    availableRoutes.editContractPage1;
  public nextPageUrl =
    'layout/' +
    availableRoutes.employeeContractManagement +
    '/' +
    availableRoutes.contractList +
    '/' +
    availableRoutes.viewContract +
    '/' +
    availableRoutes.viewContractPage2;
  private mainUrl = 'layout/' + availableRoutes.employeeContractManagement;
  public viewContractPage1FormGroup: UntypedFormGroup;
  constructor(
    // private location: Location,
    private dialogService: DialogService,
    private fb: UntypedFormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    public viewContractService: ViewContractService,
    private translate: TranslateService,
    private dateTranslate: DateTranslatePipe
  ) {}

  ngOnInit(): void {
    this.initFormGroup();
    this.checkPageData();
  }
  private checkPageData(): void {
    if (!this.viewContractService?.contractData || this.id != this.viewContractService?.contractID) {
      this.viewContractService.getContractData(+this.id).subscribe(res => {
        this.page1Data = res;
        this.viewContractPage1FormGroup.patchValue({ status: res.status });
        this.viewContractService.contractID = this.id;
      });
    } else {
      this.viewContractPage1FormGroup.patchValue({ status: this.viewContractService.contractData.status });
    }
  }
  public message() {
    if (this.getStatus !== 2 && this.viewContractService.contractData?.activeContract) {
      return this.translate.instant('employee-contract-management.activations-notice', {
        date: this.dateTranslate.transform(
          this.viewContractService.contractData.activeContract,
          this.translate.currentLang
        ),
      });
    } else if (this.getStatus !== 5 && this.viewContractService.contractData?.rescindedContract) {
      return this.translate.instant('employee-contract-management.rescinded-notice', {
        date: this.dateTranslate.transform(
          this.viewContractService.contractData.rescindedContract,
          this.translate.currentLang
        ),
      });
    }
  }

  /**
   * this method responsible for changing contract status using ChangeContractStatusDialog dialog
   */
  public changeStatus() {
    if (this.getStatus === 2 || this.getStatus === 5) {
      this.date;
      this.dialogService
        .openDialog(ChangeContractStatusDialog, {
          width: '500px',
          height: '400px',
          data: {
            status: this.getStatus,
            date: this.date,
          },
        })
        .subscribe(date => {
          if (date) {
            if (this.getStatus === 2) {
              this.viewContractService
                .changeContractStatus(+this.id, { status: this.getStatus, activeContract: date })
                .subscribe({
                  next: res => {
                    this.viewContractService.contractData = {
                      ...this.viewContractService.contractData,
                      status: res.contract.status,
                      activeContract: res.contract.activeContract,
                      rescindedContract: res.contract.rescindedContract,
                    };
                    this.page1Data = res.contract;
                    this.viewContractPage1FormGroup.patchValue({
                      status: res.contract.status,
                    });
                  },
                  error: error =>
                    this.viewContractPage1FormGroup.patchValue({
                      status: this.viewContractService.contractData.status,
                    }),
                });
            } else {
              this.viewContractService
                .changeContractStatus(+this.id, { status: this.getStatus, rescindedContract: date })
                .subscribe({
                  next: res => {
                    this.page1Data = res.contract;
                    this.viewContractService.contractData = {
                      ...this.viewContractService.contractData,
                      status: res.contract.status,
                      activeContract: res.contract.activeContract,
                      rescindedContract: res.contract.rescindedContract,
                    };
                    this.viewContractPage1FormGroup.patchValue({
                      status: res.contract.status,
                    });
                  },
                  error: error =>
                    this.viewContractPage1FormGroup.patchValue({
                      status: this.viewContractService.contractData.status,
                    }),
                });
            }
          } else {
            this.viewContractPage1FormGroup.patchValue({ status: this.viewContractService.contractData.status });
          }
        });
    } else {
      this.viewContractService.changeContractStatus(+this.id, { status: 3 }).subscribe(res => {
        this.viewContractService.contractData = {
          ...this.viewContractService.contractData,
          status: res.contract.status,
          activeContract: res.contract.activeContract,
          rescindedContract: res.contract.rescindedContract,
        };
        this.page1Data = res.contract;
      });
    }
  }

  /**
   * this method responsible for getting the current contract status.
   */
  private get getStatus() {
    return this.viewContractPage1FormGroup.get('status').value;
  }

  /**
   * this method responsible for redirecting the user to the main list.
   */
  public back(): void {
    this.router.navigate([this.mainUrl]);
  }
  private initFormGroup(): void {
    this.viewContractPage1FormGroup = this.fb.group({
      status: [null],
    });
  }

  /**
   * this method responsible for redirecting the user to the edit widget to edit the page 1 of the contract details.
   */
  public editPage(): void {
    this.router.navigate([this.editUrl, this.id]);
  }

  /**
   * this method responsible for redirecting the user to the next contract page to view its details.
   */
  public nextPage(): void {
    this.router.navigate([this.nextPageUrl, this.id]);
  }

  /**
   * this method responsible for printing the current page.
   */
  public printPage(): void {
    WindowService.printPage('print1');
  }
}
