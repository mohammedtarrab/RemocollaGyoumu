import { Component, OnInit, Input } from '@angular/core';
/**
 * Japanese name viewer
 */
@Component({
  selector: 'app-name-japan',
  templateUrl: './name-japan.component.html',
  styleUrls: ['./name-japan.component.scss'],
})
export class NameJapanComponent implements OnInit {
  @Input('data') data;

  constructor() {}

  ngOnInit(): void {}
}
