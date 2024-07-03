import { Component, OnInit, Input } from '@angular/core';
import { EmployeeManagementService } from '../../services/employee-profile.service';
/** For showing the blood group of the employee in his details */
@Component({
  selector: 'm2-blood-group',
  templateUrl: './blood-group.component.html',
  styleUrls: ['./blood-group.component.scss'],
})
export class BloodGroupComponent implements OnInit {
  @Input() info;

  constructor(public profileService: EmployeeManagementService) {}

  ngOnInit(): void {}
}
