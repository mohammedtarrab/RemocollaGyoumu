import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { availableRoutes } from 'src/app/core/constants/routes';
import { CharterService } from '../../services/charter.service';

@Component({
  selector: 'app-project-charter',
  templateUrl: './project-charter.component.html',
  styleUrls: ['./project-charter.component.scss'],
})
export class ProjectCharterComponent implements OnInit {
  accessTranslation = availableRoutes.projectManagement + '.' + availableRoutes.projectCharter;
  links = ['charter', 'categories', 'team-members'];
  activeLink = this.links[0];

  constructor(private route: ActivatedRoute, private charterService: CharterService) {}

  ngOnInit(): void {
    this.charterService.id = this.route.snapshot.params['id'];
  }
}
