import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { AgentsListGrid } from './ag-grid/agents-list.grid';
import { Agent } from '../../interfaces/agent.interface';
import { metaPaginate } from 'src/app/modules/accounts-management/interfaces/transaction.interface';
import { CustomerComponent } from '../customer/customer.component';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'm37-agents-list',
  templateUrl: './agents-list.component.html',
  styleUrls: ['./agents-list.component.scss'],
})
export class AgentsListComponent extends AgentsListGrid implements OnChanges {
  @Input('agentList') agentList: { customerAgent: Agent[]; meta: metaPaginate };

  constructor(
    public customer: CustomerComponent,
    transChild: TranslateService
  ) {
    super(transChild);
  }

  ngOnChanges(changes: SimpleChanges) {
    if (!changes['agentList'].currentValue) return;
    this.gridOptions?.api?.setRowData(this.agentList.customerAgent);
    this.paginationConfig = {
      ...this.paginationConfig,
      current_page: this.agentList.meta.current_page,
      last_page: this.agentList.meta.last_page,
    };
  }

  updatePage(page) {
    this.catchPagination(page);
    this.customer.updateFormGroup(page);
  }

  onGridReady(event) {
    if (this.agentList && this.agentList.customerAgent) {
      this.gridOptions?.api?.setRowData(this.agentList.customerAgent);
      this.paginationConfig = {
        ...this.paginationConfig,
        current_page: this.agentList.meta.current_page,
        last_page: this.agentList.meta.last_page,
      };
    }
  }
}
