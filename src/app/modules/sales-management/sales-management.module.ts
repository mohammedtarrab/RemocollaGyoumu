import { NgModule } from '@angular/core';
import { SalePaymentsHeaderCell } from './shared/cell-renderers/sale-payments-cell';
import { ChangePaymentStatusDialog } from './shared/dialogs/change-payment-status/change-payment-status.dialog';
import { SalePaymentsOperationsDialog } from './shared/dialogs/sale-payments-operations/sale-payments-operations.dialog';
import { BusinessKeywordsDialog } from './shared/dialogs/business-keywords/business-keywords.dialog';
import { SaleAgentsOperationsDialog } from './shared/dialogs/sale-agents-operations/sale-agents-operations.dialog';
import { ContractDetailsOperationsDialog } from './shared/dialogs/contract-details-operations/contract-details-operations.dialog';
import { MonthlyPaymentsChartDialog } from './shared/dialogs/monthly-payments-chart/monthly-payments-chart.dialog';
import { ConfirmationSaleChangeStatusDialog } from './shared/dialogs/confirmation-sale-closed/confirmation-sale-closed.dialog';
import { SalesHeaderCell } from './shared/cell-renderers/sales-cell';
import { SharedModule } from 'src/app/shared/shared.module';
import { SalesManagementRoutingModule } from './sales-management-routing.module';
import { SalesListComponent } from './components/sales-list/sales-list.component';
import { SalesActionsCell } from './shared/cell-renderers/sales-actions-cell';
import { SaleComponent } from './components/sale/sale.component';
import { AddSaleComponent } from './components/sale/add-sale/add-sale.component';
import { ViewSaleComponent } from './components/sale/view-sale/view-sale.component';
import { SaleStatusCell } from './shared/cell-renderers/sale-status-cell';
import { SaleProposalComponent } from './components/sale/sale-proposal/sale-proposal.component';
import { SaleAcceptedComponent } from './components/sale/sale-accepted/sale-accepted.component';
import { SaleCardComponent } from './components/sale/sale-card/sale-card.component';
import { SaleRejectedComponent } from './components/sale/sale-rejected/sale-rejected.component';
import { CustomerSelectorComponent } from './shared/components/customer-selector/customer-selector.component';
import { SaleBusinessCategoryCell } from './shared/cell-renderers/sale-business-category-cell';
import { SalesPaymentsComponent } from './components/sales-payments/sales-payments.component';
import { SaleCategoryCardComponent } from './components/sale/sale-category-card/sale-category-card.component';
import { CategoriesSelectorComponent } from './components/sale/categories-selector/categories-selector.component';
import { ContractDetailsComponent } from './components/sale/sale-accepted/contract-details/contract-details.component';
import { SaleAgentsComponent } from './components/sale/sale-accepted/sale-agents/sale-agents.component';
import { BusinessKeywordsCell } from './shared/cell-renderers/business-keywords-cell';
import { SalePaymentsComponent } from './components/sale/sale-accepted/sale-payments/sale-payments.component';
import { BusinessKeywordsComponent } from './components/sale/sale-accepted/business-keywords/business-keywords.component';
import { SalesStatusCell } from './shared/cell-renderers/status-cell';
import { MonthlyPaymentsChartComponent } from './shared/dialogs/monthly-payments-chart/chart/monthly-payments-chart.component';
import { SalesFieldCellComponent } from './shared/cell-renderers/sales-field-cell.component';
import { SalesTeamMembersListComponent } from './components/sale/sale-accepted/sales-team-members-list/sales-team-members-list.component';

@NgModule({
  declarations: [
    SalePaymentsHeaderCell,
    ChangePaymentStatusDialog,
    SalesStatusCell,
    SalePaymentsOperationsDialog,
    BusinessKeywordsDialog,
    SaleAgentsOperationsDialog,
    ContractDetailsOperationsDialog,
    MonthlyPaymentsChartDialog,
    ConfirmationSaleChangeStatusDialog,
    SalesHeaderCell,
    SalesListComponent,
    SalesActionsCell,
    SaleComponent,
    AddSaleComponent,
    ViewSaleComponent,
    SaleStatusCell,
    SaleProposalComponent,
    SaleAcceptedComponent,
    SaleCardComponent,
    SaleRejectedComponent,
    CustomerSelectorComponent,
    SaleBusinessCategoryCell,
    SalesPaymentsComponent,
    SaleCategoryCardComponent,
    CategoriesSelectorComponent,
    ContractDetailsComponent,
    SaleAgentsComponent,
    BusinessKeywordsCell,
    SalePaymentsComponent,
    BusinessKeywordsComponent,
    MonthlyPaymentsChartComponent,
    SalesFieldCellComponent,
    SalesTeamMembersListComponent,
  ],
  imports: [SharedModule, SalesManagementRoutingModule],
  exports: [],
})
export class SalesManagementModule {}
