import { Component, OnInit } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { availableRoutes } from 'src/app/core/constants/routes';

@Component({
  selector: 'knowledge-base-management',
  templateUrl: './knowledge-base-management.component.html',
  styleUrls: ['./knowledge-base-management.component.scss'],
})
export class KnowledgeBaseManagementComponent implements OnInit {
  accessTranslation = availableRoutes.knowledgeBaseManagement;
  constructor() {}
  ngOnInit(): void {}
}
