import { Component, OnInit } from '@angular/core';
import { Subject } from 'rxjs';
import { availableRoutes } from 'src/app/core/constants/routes';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { CompanyStructureService } from '../../services/company-structure.service';
import { AddNodeDialogComponent } from '../../shared/dialogs/add-node-dialog/add-node-dialog.component';
import { DeleteNodeDialogComponent } from '../../shared/dialogs/delete-node-dialog/delete-node-dialog.component';
import { EditNodeDialogComponent } from '../../shared/dialogs/edit-node-dialog/edit-node-dialog.component';
@Component({
  selector: 'm16-company-structure',
  templateUrl: './company-structure.component.html',
  styleUrls: ['./company-structure.component.scss'],
})
/**
 * this component is responsible for viewing job titles and departments tree
 */
export class CompanyStructureComponent implements OnInit {
  public editMode: boolean = false;
  public dataArrived: boolean = false;
  public links = [];
  // the following property is responsible for showing every node and it must contains (id,label,parentId) and you can add extra properties too
  public nodes: { id: string; label: string; parentId: string; department: any }[] = [];
  private departments = [];
  public accessTranslation = availableRoutes.companyDetailsManagement + '.' + availableRoutes.companyDetails;
  // the following property is a subject observable responsible for updating the tree after the data is received
  update$: Subject<boolean> = new Subject();
  // the following property is a subject observable responsible for centering the tree
  center$ = new Subject();
  // the following property is a subject observable and it's used to zoom 100% to show all the nodes
  zoomToFit$ = new Subject();

  constructor(
    private dialogService: DialogService,
    private companyStructureService: CompanyStructureService
  ) {
    // getting the initial data from the backend and assign to nodes property and links property
    this.companyStructureService.getJobTitle().subscribe(res => {
      this.nodes = res;
      this.nodes.forEach(node => {
        this.links.push({
          id: 'a' + node.id,
          source: node.parentId,
          target: node.id,
        });
      });
      this.update$.next(true);
      this.dataArrived = true;
    });
    this.companyStructureService.getDepartments.subscribe(res => (this.departments = res.data));
  }

  ngOnInit(): void {}
  /**
   * this method is responsible for deleting job title node by opening the "delete node" confirmation dialog
   * @param e - click event
   * @param node - contains all node properties (id,parent id,etc...)
   */
  public deleteNode(e, node): void {
    e.stopPropagation();
    this.dialogService
      .openDialog(DeleteNodeDialogComponent, {
        width: '500px',
        data: { name: node.label },
      })
      .subscribe(res => {
        if (res && this.nodes.length !== 1) {
          this.companyStructureService.deleteJobTitle(+node.id).subscribe(res => {
            this.nodes = res;
            this.links = [];
            this.nodes.forEach(node => {
              this.links.push({
                id: 'a' + node.id,
                source: node.parentId,
                target: node.id,
              });
            });
            this.update$.next(true);
          });
        }
      });
  }
  /**
   * this method is responsible for adding node by opening "add node" dialog
   * @param e - click event
   * @param node - contains all node properties (id,parent id,etc...)
   */
  public addNode(e, node): void {
    e.stopPropagation();
    this.dialogService
      .openDialog(AddNodeDialogComponent, {
        width: '500px',
        data: { departments: this.departments },
      })
      .subscribe(data => {
        if (data) {
          this.companyStructureService
            .addJobTitle({ name: data.name, job_title_id: node.id, department_id: data.department_id })
            .subscribe(res => {
              this.createNode(
                res.data.id.toString(),
                res.data.job_title_id.toString(),
                res.data.name,
                res.data.department
              );
            });
        }
      });
  }
  /**
   * this method is responsible for creating the node by creating newNode object and new link and push it to nodes and links arrays respectively
   * @param id - node id comes from the backend
   * @param parentId - the id of the parent node
   * @param label - the title of the node
   * @param department - the department that the node belongs to
   */
  private createNode(id: string, parentId: string, label: string, department: any) {
    const newNode = { id, parentId, label, department };
    const newLink = { id: 'l' + id, source: parentId, target: id };
    this.links.push(newLink);
    this.nodes.push(newNode);
    this.update$.next(true);
  }
  /**
   * this method is responsible for editing the job title node by opening the "edit node" dialog if the editMode property is true
   * @param node
   */
  public editNode(node): void {
    if (this.editMode) {
      this.dialogService
        .openDialog(EditNodeDialogComponent, {
          width: '500px',
          data: { node, departments: this.departments },
        })
        .subscribe(data => {
          if (data) {
            this.companyStructureService
              .editJobTitle(node.id, data.name, node.parentId, data.department_id)
              .subscribe(res => {
                const index = this.nodes.findIndex(el => el.id === node.id);
                this.nodes[index].label = res.data.name;
                this.nodes[index].department = res.data.department;
              });
          }
        });
    }
  }
}
