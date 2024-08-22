import { ICellRendererAngularComp } from 'ag-grid-angular';
import { Component } from '@angular/core';
import { ICellRendererParams } from 'ag-grid-community';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { CharterService } from 'src/app/modules/project-management/services/charter.service';
import { DeleteDialogComponent } from 'src/app/shared/components/delete-dialog/delete-dialog.component';
import { NameJapanPipe } from 'src/app/shared/pipes/name-japan.pipe';

@Component({
  template: `
    <div class="content">
      <button
        [ngClass]="{ padding: isProjectManager }"
        mat-stroked-button
        [disabled]="isProjectManager"
        [matTooltip]="isProjectManager ? 'cant delete project manager' : ''"
        color="red"
        (click)="deleteTeamMember()"
        matTooltipPosition="above"
        *ngIf="charterService.canDeleteTeamMember && !charterService.isClosedProject && !cell.data?.isManager">
        <mat-icon svgIcon="delete_bin"></mat-icon>
      </button>
    </div>
  `,
  styles: [
    `
      .content {
        .padding {
        }
      }
    `,
  ],
  providers: [NameJapanPipe],
})
export class DeleteActionCell implements ICellRendererAngularComp {
  public cell: ICellRendererParams;
  transId: number;
  isProjectManager: boolean;
  projectManagerId: any;

  constructor(
    private dialog: DialogService,
    public charterService: CharterService,
    private nameJapanPipe: NameJapanPipe
  ) {}

  agInit(params: ICellRendererParams): void {
    this.cell = params;
    this.projectManagerId = this.cell?.context.componentParent.projectManger?.id;
    this.isProjectManager = this.cell?.data?.id === this.projectManagerId;
  }

  refresh(params: ICellRendererParams): boolean {
    return false;
  }

  deleteTeamMember() {
    this.dialog
      .openDialog(DeleteDialogComponent, {
        width: '500px',
        height: '200px',
        panelClass: 'delete-dialog-custom',
        data: { title: 'team-member', nameToDelete: this.nameJapanPipe.transform(this.cell.data), msg: 'delete-msg' },
      })
      .subscribe(data => {
        if (data === 'delete') {
          this.charterService
            .deleteTeamMember(this.charterService.id, this.cell.data.id)
            .subscribe(res => this.cell.api.applyTransaction({ remove: [this.cell.data] }));
        }
      });
  }
}
