import { Component, OnInit, Input } from '@angular/core';
/** Fillin user japanese name shared fields */
@Component({
  selector: 'app-fill-name',
  templateUrl: './fill-name.component.html',
  styleUrls: ['./fill-name.component.scss'],
})
export class FillNameComponent implements OnInit {
  @Input() form;
  accessTranslation = 'shared.name-japan';
  constructor() {}

  ngOnInit(): void {}

  getControl(name: string) {
    return this.form.get(name);
  }
}
