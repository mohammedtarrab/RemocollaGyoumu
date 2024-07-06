import { Component, Input } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
/**
 * Component for displaying a list of sales team members.
 */
@Component({
  selector: 'm34-sales-team-members-list',
  templateUrl: './sales-team-members-list.component.html',
  styleUrls: ['./sales-team-members-list.component.scss'],
})
export class SalesTeamMembersListComponent {
  @Input('accessTranslation') accessTranslation: string;
  @Input('data') data: any[];

  constructor(public translate: TranslateService) {
    
  }
}
