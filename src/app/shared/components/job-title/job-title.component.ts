import { Component, OnInit, Input } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { DropDownService } from '../../services/drop-down.service';
import { JobTitle } from './job-title.interface';
/** Job Title selector shared component */
@Component({
  selector: 'app-job-title',
  templateUrl: './job-title.component.html',
  styleUrls: ['./job-title.component.scss'],
})
export class JobTitleComponent implements OnInit {
  @Input() form: UntypedFormGroup;
  jobTitles: JobTitle[];

  constructor(private dropService: DropDownService) {}

  ngOnInit(): void {
    this.dropService.getJobTitles().subscribe(res => {
      this.jobTitles = res.data;
    });
  }

  getControl(field: string) {
    return this.form.get(field);
  }
}
