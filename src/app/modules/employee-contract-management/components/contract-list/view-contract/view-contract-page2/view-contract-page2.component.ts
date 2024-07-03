import { Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { take } from 'rxjs';
import { availableRoutes } from 'src/app/core/constants/routes';
import { ChangeContractStatusDialog } from 'src/app/modules/employee-contract-management/dialogs/change-contract-status-dialog/change-contract-status-dialog.component';
import { ViewContractService } from 'src/app/modules/employee-contract-management/services/view-contract.service';
import { DateTranslatePipe } from 'src/app/shared/pipes/dateTranslate.pipe';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { WindowService } from 'src/app/shared/services/window.service';
// import { WindowService } from 'src/app/shared/services/window.service';

@Component({
  selector: 'app-view-contract-page2',
  templateUrl: './view-contract-page2.component.html',
  styleUrls: ['./view-contract-page2.component.scss'],
})

/**
 * this component responsible for viewing second page details of the contract
 */
export class ViewContractPage2Component implements OnInit {
  public accessTranslation = availableRoutes.employeeContractManagement + '.' + availableRoutes.contractList;
  private mainUrl = 'layout/' + availableRoutes.employeeContractManagement;
  public editUrl =
    'layout/' +
    availableRoutes.employeeContractManagement +
    '/' +
    availableRoutes.contractList +
    '/' +
    availableRoutes.editContract +
    '/' +
    availableRoutes.editContractPage1;
  public prevPageUrl =
    'layout/' +
    availableRoutes.employeeContractManagement +
    '/' +
    availableRoutes.contractList +
    '/' +
    availableRoutes.viewContract +
    '/' +
    availableRoutes.viewContractPage1;
  private id = this.route.snapshot.paramMap.get('id');
  public viewContractPage2FormGroup: UntypedFormGroup;
  public total: any = {};

  public backData: any = { dynamic: [] };

  constructor(
    private fb: UntypedFormBuilder,
    private location: Location,
    private router: Router,
    private route: ActivatedRoute,
    public viewContractService: ViewContractService,
    private dialogService: DialogService,
    private translate: TranslateService,
    private dateTranslate: DateTranslatePipe
  ) {}
  public back(): void {
    this.router.navigate([this.mainUrl]);
  }
  public prevPage(): void {
    this.router.navigate([this.prevPageUrl, this.id]);
  }
  public editPage(): void {
    this.router.navigate([this.editUrl, this.id]);
  }
  public changeStatus() {
    if (this.getStatus === 2 || this.getStatus === 5) {
      this.dialogService
        .openDialog(ChangeContractStatusDialog, {
          width: '400px',
          height: '330px',
          data: {
            status: this.getStatus,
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
                    this.viewContractPage2FormGroup.patchValue({
                      status: res.contract.status,
                    });
                  },
                  error: error =>
                    this.viewContractPage2FormGroup.patchValue({
                      status: this.viewContractService.contractData.status,
                    }),
                });
            } else {
              this.viewContractService
                .changeContractStatus(+this.id, { status: this.getStatus, rescindedContract: date })
                .subscribe({
                  next: res => {
                    this.viewContractService.contractData = {
                      ...this.viewContractService.contractData,
                      status: res.contract.status,
                      activeContract: res.contract.activeContract,
                      rescindedContract: res.contract.rescindedContract,
                    };
                    this.viewContractPage2FormGroup.patchValue({
                      status: res.contract.status,
                    });
                  },
                  error: error =>
                    this.viewContractPage2FormGroup.patchValue({
                      status: this.viewContractService.contractData.status,
                    }),
                });
            }
          } else {
            this.viewContractPage2FormGroup.patchValue({ status: this.viewContractService.contractData.status });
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
      });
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
  ngOnInit(): void {
    this.viewContractPage2FormGroup = this.fb.group({
      status: [null],
    });
    this.checkPageData();
  }
  public printPage() {
    WindowService.printPage('print');
  }
  private checkPageData(): void {
    if (!this.viewContractService.contractData || this.id != this.viewContractService.contractID) {
      this.viewContractService.getContractData(+this.id).subscribe(res => {
        this.viewContractPage2FormGroup.patchValue({ status: res.status });
        this.viewContractService.contractID = this.id;
      });
    } else {
      this.viewContractPage2FormGroup.patchValue({ status: this.viewContractService.contractData.status });
    }
  }
  public checkLang(): boolean {
    if (this.translate.currentLang === 'jp') {
      return true;
    } else {
      return false;
    }
  }
  private get getStatus() {
    return this.viewContractPage2FormGroup.get('status').value;
  }
}
