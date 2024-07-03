import { Component, OnInit } from '@angular/core';
import { CompanyDetailsCardService } from '../../services/company-details-card.service';
import { CompanyDetailsService } from '../../services/company-details.service';

@Component({
  selector: 'app-company-details',
  templateUrl: './company-details.component.html',
  styleUrls: ['./company-details.component.scss'],
})
/**
 * this component is the wrapper component that wraps all the sections in company details tab
 */
export class CompanyDetailsComponent implements OnInit {
  constructor(
    private companyDetailsService: CompanyDetailsService,
    private companyDetailsCardService: CompanyDetailsCardService
  ) {}

  ngOnInit(): void {
    this.initPage();
  }
  /**
   * this method is responsible for initializing editMode and getting the data from the backend and assign it to companyDetails subject observable in company details card service
   */
  initPage() {
    this.companyDetailsCardService.editMode.next(false);
    this.companyDetailsService.getAllInfo().subscribe(res => {
      this.companyDetailsCardService.companyDetails.next(res.data);
    });
  }
}
