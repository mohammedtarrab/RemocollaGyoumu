import { Component, OnInit, Input } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { DropDownService } from '../../services/drop-down.service';
import { Department } from './department.interface';
/** Department selector shared field  */
@Component({
  selector: 'app-department',
  templateUrl: './department.component.html',
  styleUrls: ['./department.component.scss'],
})
export class DepartmentComponent implements OnInit {
  @Input() form: UntypedFormGroup;
  departments: Department[] = [];

  constructor(private dropService: DropDownService) {}

  ngOnInit(): void {
    this.dropService.getDepartments().subscribe(res => {
      this.departments = res.data;
    });
  }

  getControl(field: string) {
    return this.form.get(field);
  }
}
