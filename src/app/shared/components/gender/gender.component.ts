import { Component, Input, OnInit } from '@angular/core';
/** Shared gender selector */
@Component({
  selector: 'app-gender',
  templateUrl: './gender.component.html',
  styleUrls: ['./gender.component.scss'],
})
export class GenderComponent implements OnInit {
  constructor() {}
  @Input() genderForm;
  ngOnInit(): void {}
}
