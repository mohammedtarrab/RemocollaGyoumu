import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { availableRoutes } from 'src/app/core/constants/routes';
import { DashboardService } from '../../services/dashboard.service';
import { Subscription } from 'rxjs';
@Component({
  selector: 'app-projects-dashboard',
  templateUrl: './projects-dashboard.component.html',
  styleUrls: ['./projects-dashboard.component.scss'],
})
export class ProjectsDashboardComponent implements OnInit, OnDestroy {
  accessTranslation = availableRoutes.projectManagement + '.' + availableRoutes.projectsDashboard;
  currentTab: string = '';
  sub$: Subscription;
  constructor(public dashboardService: DashboardService, private router: Router, private route: ActivatedRoute) {
    this.dashboardService.memberId = route.snapshot.params['id'];
  }
  ngOnInit(): void {
    this.checkActiveRoute();
    this.sub$ = this.router.events.subscribe(res => {
      this.checkActiveRoute();
    });
  }

  ngOnDestroy(): void {
    this.sub$.unsubscribe();
  }

  navigate(url: string) {
    const moduleUrl = 'layout/projects-management';
    this.router.navigate([moduleUrl + url]);
  }

  checkActiveRoute() {
    this.currentTab = this.router.url.includes('tasks')
      ? 'tasks'
      : this.router.url.includes('performance')
      ? 'performance'
      : 'entries';
  }
}
