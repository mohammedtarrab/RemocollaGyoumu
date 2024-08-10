import { Component, OnInit, Output } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Component({
  selector: 'app-evaluate-stars',
  templateUrl: './evaluate-stars.component.html',
  styleUrls: ['./evaluate-stars.component.scss'],
})
export class EvaluateStarsComponent implements OnInit {
  @Output('rateValue') rateValue = new BehaviorSubject<{ quality: number; productivity: number } | null>(null);
  rate = { quality: 0, productivity: 0 };
  constructor() {}
  ngOnInit(): void {}
  setRate(rateCriteria: 'quality' | 'productivity', value: number) {
    this.rate[rateCriteria] = value;
    this.rateValue.next(this.rate);
  }
}
