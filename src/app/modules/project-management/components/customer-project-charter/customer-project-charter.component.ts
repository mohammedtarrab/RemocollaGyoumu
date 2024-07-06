import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { availableRoutes } from 'src/app/core/constants/routes';
import { CharterService } from '../../services/charter.service';
import { M23ChartMembers, ProjectCharter } from '../../interfaces/project-charter.interface';
import { Subscription } from 'rxjs';
/** Component for Handling the Customer project Charter page details*/
@Component({
  selector: 'app-project-charter',
  templateUrl: './customer-project-charter.component.html',
  styleUrls: ['./customer-project-charter.component.scss'],
})
export class CustomerProjectCharterComponent implements OnInit, OnDestroy {
  accessTranslation = availableRoutes.projectManagement + '.' + availableRoutes.projectCharter;
  projectDetails: ProjectCharter;
  projectChart: { date: string; hours: string }[];
  membersChart: M23ChartMembers[];
  employees: any[];
  sub$: Subscription;
  agentsList: any;

  constructor(
    private route: ActivatedRoute,
    private charterService: CharterService
  ) {}

  ngOnInit(): void {
    /** Store project id in Charter service */
    this.charterService.id = this.route.snapshot.params['id'];

    /** Fetch project details */
    this.getProjectCharter();

    /** Watch  triggerProjectDetails to know the time to refresh page data to update */
    this.sub$ = this.charterService.triggerProjectDetails.subscribe(v => {
      if (v) this.getProjectCharter(v === 'ignore' ? true : false);
    });
  }

  /** Get the project details via endpoint by calling it from charterService */
  getProjectCharter(ignore?: boolean) {
    this.charterService.getCustomerProjectCharter(this.charterService.id).subscribe(res => {
      if (!ignore) this.projectDetails = res.details;
      this.employees = res.details.employees;
      this.projectChart = res.projectChart;
      this.membersChart = res.membersChart;
      this.agentsList = res.details.saleDetails.saleAccepted.agents;
    });
  }

  /** Unsubscribe from sub$ to avoid memory lag */
  ngOnDestroy(): void {
    this.sub$.unsubscribe();
  }
}
