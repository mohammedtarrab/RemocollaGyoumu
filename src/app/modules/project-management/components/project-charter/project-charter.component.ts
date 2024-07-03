import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { availableRoutes } from 'src/app/core/constants/routes';
import { CharterService } from '../../services/charter.service';
import { M23ChartMembers, ProjectCharter } from '../../interfaces/project-charter.interface';
import { Subscription } from 'rxjs';
/** Component for Handling the Company project Charter page details */

@Component({
  selector: 'app-project-charter',
  templateUrl: './project-charter.component.html',
  styleUrls: ['./project-charter.component.scss'],
})
export class ProjectCharterComponent implements OnInit, OnDestroy {
  accessTranslation = availableRoutes.projectManagement + '.' + availableRoutes.projectCharter;
  projectDetails: ProjectCharter;
  projectChart: { date: string; hours: string }[];
  membersChart: M23ChartMembers[];
  employees: any[];
  sub$: Subscription;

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
      if (v) {
        this.getProjectCharter(v === 'refresh' ? false : true);
      }
    });
  }

  /** Get the project details via endpoint by calling it from charterService */
  getProjectCharter(ignore?: boolean) {
    this.charterService.getProjectCharter(this.charterService.id).subscribe(res => {
      if (!ignore) this.projectDetails = res.details;
      this.employees = res.details.employees;
      this.projectChart = res.projectChart;
      this.membersChart = res.membersChart;
    });
  }

  /** Unsubscribe from sub$ to avoid memory lag */
  ngOnDestroy(): void {
    this.sub$.unsubscribe();
  }
}
