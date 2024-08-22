import { Component, Input, OnInit, Output } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Component({
  selector: 'app-evaluate-stars',
  templateUrl: './evaluate-stars.component.html',
  styleUrls: ['./evaluate-stars.component.scss'],
})
export class EvaluateStarsComponent implements OnInit {
  @Output('rateValue') rateValue = new BehaviorSubject<{ quality: number; productivity: number } | null>(null);
  @Input('taskData') taskData: any;
  rates = { quality: 0, productivity: 0 };
  constructor() {}
  ngOnInit(): void {
    this.rates.quality = this.taskData?.quality ?? 0;
    this.rates.productivity = this.taskData?.productivity ?? 0;
    this.rateValue.next(this.rates);
  }
  setRate(rateCriteria: 'quality' | 'productivity', value: number) {
    this.rates[rateCriteria] = value;
    this.rateValue.next(this.rates);
  }
}
