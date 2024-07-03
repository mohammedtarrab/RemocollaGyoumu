import { Injectable } from '@angular/core';
import { Observable, finalize, map } from 'rxjs';
import { QueryStringParameters } from 'src/app/core/api/query-string-parameters';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';
import { getSaleAdapter } from '../shared/adapters/get-sale-adapter';
import { updateSaleAdapter } from '../shared/adapters/update-sale-adapter';
import { notifierService } from 'src/app/shared/components/notifier/notifier.service';
import { TranslateService } from '@ngx-translate/core';
import * as moment from 'moment';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FieldLengthValidator } from 'src/app/shared/validators/must-length-fit.validator';
import { DatesComparison } from 'src/app/shared/validators/date.validator';
import { emailValidator } from 'src/app/shared/validators/email.validator';
import { NumberValidator } from 'src/app/shared/validators/must-number';
import { WhiteSpaceValidator } from 'src/app/shared/validators/whiteSpace.validator';
/**
 * Angular service for managing sales-related operations.
 */
@Injectable({
  providedIn: 'root',
})
export class SalesManagementService {
  /**
   * Flag indicating whether the service is in edit mode.
   * @property {boolean} editMode - Indicates whether the service is in edit mode.
   */
  editMode: boolean = false;
  showConfirmationAfterSave = false;

  /**
   * Flag indicating whether the construction number is currently loading.
   * @property {boolean} isConstructionNumberLoading - Indicates whether the construction number is loading.
   */
  isConstructionNumberLoading: boolean = false;

  constructor(
    private apiHttpService: ApiHttpService,
    private apiEndpointsService: ApiEndpointsService,
    private notifierService: notifierService,
    private translate: TranslateService,
    private fb: FormBuilder
  ) {}

  /**
   * Retrieves the sales management list with optional pagination and filtering.
   * @param {number} [page] - The page number for pagination.
   * @param {any} [filterObj] - Optional filter object.
   * @returns {Observable} - Observable containing the sales management list.
   */
  getSalesManagementList(page?: number, filterObj?: any) {
    const url = this.apiEndpointsService.createUrlWithQueryParameters(
      'sales-management/sales',
      (qs: QueryStringParameters) => {
        this.checkDatePicker(filterObj, qs);
        qs.push('page', page);
      }
    );
    return this.apiHttpService.get(url);
  }

  /**
   * Retrieves a list of payments with pagination and optional filters.
   * @param page - Page number for pagination.
   * @param filterObj - Object containing filters for the payment list.
   * @returns Observable containing the payment list.
   */
  getPaymentsList(page?: number, filterObj?) {
    const url = this.apiEndpointsService.createUrlWithQueryParameters(
      'sales-management/payments',
      (qs: QueryStringParameters) => {
        this.checkDatePicker(filterObj.filter, qs);
        if (filterObj.year) qs.push('year', filterObj.year);
        qs.push('page', page);
      }
    );
    return this.apiHttpService.get(url);
  }

  /**
   * this method is responsible for checking if the filter's forms are truly not null value
   * @param data - filter object which contains all the filter forms
   * @param qs - query param array
   */
  checkDatePicker(data, qs) {
    for (let key in data) {
      if (data[key] !== null && data[key] !== undefined) {
        if (key === 'constructionDate' || key === 'bidDate' || key === 'datePickerRange') {
          if (!data[key].start || !data[key].end) {
            continue;
          } else {
            qs.push(
              `filter[${key}]`,
              `${moment(data[key].start).format('YYYY-MM-DD')},${moment(data[key].end).format('YYYY-MM-DD')}`
            );
          }
        } else if (data[key] instanceof Date) {
          qs.push(`filter[${key}]`, `${moment(data[key]).format('YYYY-MM-DD')}`);
        } else {
          qs.push(`filter[${key}]`, `${data[key]}`);
        }
      }
    }
  }

  /**
   * Exports the sales list as a blob.
   * @returns Observable containing the exported sales list as a blob.
   */
  exportSalesList() {
    const url = this.apiEndpointsService.createUrlWithPathVariables('sales-management', ['sales', 'export-sale-list']);
    const options = { observe: 'response', responseType: 'blob' };
    return this.apiHttpService.get(url, options);
  }

  /**
   * Exports the payments list as a blob.
   * @returns Observable containing the exported payments list as a blob.
   */
  exportPayments(year: any) {
    const url = 'sales-management/payments/export-payments-list'
    const urlQueryParams = this.apiEndpointsService.createUrlWithQueryParameters(url, qs => {
      qs.push('year', year);
    });
    const options = { observe: 'response', responseType: 'blob' };
    return this.apiHttpService.get(urlQueryParams, options);
  }

  /**
   * Deletes a sale by ID.
   * @param id - ID of the sale to be deleted.
   * @returns Observable indicating the success of the operation.
   */
  deleteSale(id) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('sales-management', ['sales', 'delete', id]);
    return this.apiHttpService.delete(url);
  }

  /**
   * Creates a new sale.
   * @param data - Data for creating the sale.
   * @returns Observable containing the created sale data.
   */
  createSale(data) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('sales-management', ['sales', 'add']);
    data = updateSaleAdapter(data);
    let formData = new FormData();
    const idx = [];
    if (data.saleAccepted) {
      delete data.saleAccepted.constructionNumber;
      data.saleAccepted.payments.forEach((payment, index) => {
        if (payment.file) {
          idx.push(index);
        }
        if (payment.paymentDate) {
          data.saleAccepted.payments[index].paymentDate = moment(payment.paymentDate).format('yyyy-MM');
        }
      });
      const dataS = JSON.stringify({ ...data, idx });
      formData.append('data', dataS);
      data.saleAccepted.payments.forEach((payment, index) => {
        if (payment.file) {
          formData.append('files[]', payment.file);
        }
        if (payment.paymentDate) {
          data.saleAccepted.payments[index].paymentDate = moment(payment.paymentDate).format('yyyy-MM');
        }
      });
    } else {
      const dataS = JSON.stringify(data);
      formData.append('data', dataS);
    }
    return this.apiHttpService.post(url, formData).pipe(map(getSaleAdapter));
  }

  /**
   * Retrieves details of a sale by ID.
   * @param id - ID of the sale.
   * @returns Observable containing the details of the sale.
   */
  getSaleDetails(id) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('sales-management', ['sales', 'view', id]);
    return this.apiHttpService.get(url).pipe(map(getSaleAdapter));
  }

  /**
   * Updates a sale to an accepted status.
   * @param form - Form data for the sale.
   * @param data - Data to be updated for the accepted sale.
   * @returns Observable indicating the success of the operation.
   */
  updateToAccepted(form, data) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('sales-management', ['sales', 'accept', form.id]);
    let formData = new FormData();
    const idx = [];
    data.payments.forEach((payment, index) => {
      if (payment.file) {
        idx.push(index);
      }
    });
    const dataS = JSON.stringify({ saleAccepted: { ...data }, idx });
    formData.append('data', dataS);
    data.payments.forEach((payment, index) => {
      if (payment.file) {
        formData.append('files[]', payment.file);
      }
    });
    return this.apiHttpService.post(url, formData);
  }

  /**
   * Updates a sale to a rejected status.
   * @param form - Form data for the sale.
   * @param data - Data to be updated for the rejected sale.
   * @param editMode - Indicates whether it's an edit mode or not.
   * @param status - Status of the rejected sale.
   * @returns Observable containing the updated sale data.
   */
  updateToRejected(form, data, editMode, status) {
    let url;
    // checking if the user is adding rejected status or updating it
    if (editMode) {
      url = this.apiEndpointsService.createUrlWithPathVariables('sales-management', ['sales', 'edit', form.id]);
      let formData = new FormData();
      data = { status, saleName: form.saleProposal.saleName, saleRejected: data };
      const dataS = JSON.stringify(data);
      formData.append('data', dataS);
      return this.apiHttpService.post(url, formData).pipe(map(getSaleAdapter));
    } else {
      url = this.apiEndpointsService.createUrlWithPathVariables('sales-management', ['sales', 'reject', form.id]);
      return this.apiHttpService.put(url, { saleRejected: data });
    }
  }

  /**
   * Updates a sale to a closed status.
   * @param id - ID of the sale to be closed.
   * @returns Observable indicating the success of the operation.
   */
  updateSaleStatus(id, status: 1 | 2 | 3 | 4) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('sales-management', ['sales', 'change-status', id]);
    return this.apiHttpService.post(url, { status });
  }

  /**
   * Updates an existing sale by ID.
   * @param id - ID of the sale to be updated.
   * @param data - Data for updating the sale.
   * @param status - Status of the updated sale.
   * @returns Observable containing the updated sale data.
   */
  updateSale(id, data, status) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('sales-management', ['sales', 'edit', id]);
    data = {
      saleName: data.saleName,
      status,
      saleProposal: {
        ...data,
        customer: data.customer.id ? data.customer.id : data.customer,
        bidDate: data.bidDate ? moment(data.bidDate).format('yyyy-MM-DD') : null,
      },
    };
    let formData = new FormData();
    const dataS = JSON.stringify(data);
    formData.append('data', dataS);

    return this.apiHttpService.post(url, formData).pipe(map(getSaleAdapter));
  }

  saveChangesFirst() {
    this.notifierService.showNotification(this.translate.instant('notification.already-edit-opened'));
  }

  /**
   * Retrieves the first page of sales categories.
   * @param page - Page number to retrieve.
   * @returns Observable containing sales categories data.
   */
  getCategoriesOne(page: number) {
    const url = this.apiEndpointsService.createUrl(`sales-management/sales/categories?page=${page}`);
    return this.apiHttpService.get(url, {
      headers: { skip: 'true' },
    });
  }

  /**
   * Retrieves the children of a sales category.
   * @param id - ID of the parent category.
   * @param page - Page number to retrieve.
   * @returns Observable containing the children categories data.
   */
  getCategoryChildren(id: number, page: number) {
    const url = this.apiEndpointsService.createUrl(`sales-management/sales/get-children-category/${id}?page=${page}`);
    return this.apiHttpService.get(url, {
      headers: { skip: 'true' },
    });
  }

  /**
   * Searches for a sales category by name.
   * @param filter - Name of the category to search for.
   * @returns Observable containing the search results.
   */
  searchCategory(filter) {
    const url = this.apiEndpointsService.createUrl(`sales-management/sales/search-categories?category-name=${filter}`);
    return this.apiHttpService.get(url, {
      headers: { skip: 'true' },
    });
  }

  /**
   * Deletes contract details for a sale.
   * @param id - ID of the contract details to be deleted.
   * @returns Observable indicating the success of the operation.
   */
  deleteContractDetails(id) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('sales-management', [
      'sales',
      'delete-contract-details',
      id,
    ]);
    return this.apiHttpService.delete(url);
  }

  /**
   * Edits contract details for a sale.
   * @param id - ID of the contract details to be edited.
   * @param data - Data to be updated for the contract details.
   * @returns Observable containing the updated contract details.
   */
  editContractDetails(id: any, data: any): Observable<any> {
    const url = this.apiEndpointsService.createUrlWithPathVariables('sales-management', [
      'sales',
      'edit-contract-details',
      id,
    ]);
    return this.apiHttpService.put(url, data);
  }

  /**
   * Adds contract details for a sale.
   * @param saleId - ID of the sale to which contract details will be added.
   * @param data - Data for the new contract details.
   * @returns Observable containing the added contract details.
   */
  addContractDetails(saleId: any, data: any): Observable<any> {
    const url = this.apiEndpointsService.createUrlWithPathVariables('sales-management', [
      'sales',
      'add-contract-details',
      saleId,
    ]);
    return this.apiHttpService.post(url, data);
  }

  /**
   * Edits order details for a sale.
   * @param saleId - ID of the sale for which order details will be edited.
   * @param data - Data to be updated for the order details.
   * @returns Observable containing the updated order details.
   */
  editOrderDetails(saleId: any, data: any): Observable<any> {
    const url = this.apiEndpointsService.createUrlWithPathVariables('sales-management', [
      'sales',
      'edit',
      'order-details',
      saleId,
    ]);
    return this.apiHttpService.put(url, data);
  }

  /**
   * Adds an agent for a sale.
   * @param saleId - ID of the sale to which the agent will be added.
   * @param data - Data for the new agent.
   * @returns Observable containing the added agent details.
   */
  addAgent(saleId: any, data: any): Observable<any> {
    const url = this.apiEndpointsService.createUrlWithPathVariables('sales-management', [
      'sales',
      'add-agent-details',
      saleId,
    ]);
    return this.apiHttpService.post(url, data);
  }

  /**
   * Edits an existing agent for a sale.
   * @param saleId - ID of the sale for which the agent will be edited.
   * @param data - Data to be updated for the agent.
   * @returns Observable containing the updated agent details.
   */
  editAgent(saleId: any, data: any): Observable<any> {
    const url = this.apiEndpointsService.createUrlWithPathVariables('sales-management', [
      'sales',
      'edit-agent-details',
      saleId,
    ]);
    return this.apiHttpService.put(url, data);
  }

  /**
   * Deletes an agent for a sale.
   * @param id - ID of the agent to be deleted.
   * @returns Observable indicating the success of the operation.
   */
  deleteAgent(id: any): Observable<any> {
    const url = this.apiEndpointsService.createUrlWithPathVariables('sales-management', [
      'sales',
      'delete-agent-details',
      id,
    ]);
    return this.apiHttpService.delete(url);
  }

  /**
   * Adds payment details for a sale.
   * @param saleId - ID of the sale to which payment details will be added.
   * @param data - Data for the new payment details.
   * @returns Observable containing the added payment details.
   */
  addPayment(saleId: any, data: any): Observable<any> {
    const url = this.apiEndpointsService.createUrlWithPathVariables('sales-management', [
      'sales',
      'add-payment-details',
      saleId,
    ]);
    const formData = new FormData();
    const idx = [0];
    const dataS = JSON.stringify({ ...data, idx });
    formData.append('data', dataS);
    if (data.file) formData.append('files[]', data.file);
    return this.apiHttpService.post(url, formData);
  }

  /**
   * Edits payment details for a sale.
   * @param id - ID of the payment details to be edited.
   * @param data - Data to be updated for the payment details.
   * @returns Observable containing the updated payment details.
   */
  editPayment(id: any, data: any): Observable<any> {
    const formData = new FormData();
    const idx = [0];
    if (data.file?.fileName) {
      data = { ...data, isOld: true };
    } else {
      data = { ...data, isOld: false };
      formData.append('files[]', data.file);
    }
    const dataS = JSON.stringify({ ...data, idx });
    formData.append('data', dataS);
    const url = this.apiEndpointsService.createUrlWithPathVariables('sales-management', [
      'sales',
      'edit-payment-details',
      id,
    ]);
    return this.apiHttpService.post(url, formData);
  }

  /**
   * Deletes payment details for a sale.
   * @param id - ID of the payment details to be deleted.
   * @returns Observable indicating the success of the operation.
   */
  deletePayment(id: any): Observable<any> {
    const url = this.apiEndpointsService.createUrlWithPathVariables('sales-management', [
      'sales',
      'delete-payment-details',
      id,
    ]);
    return this.apiHttpService.delete(url);
  }

  /**
   * Changes the payment status for a sale.
   * @param id - ID of the payment details for which the status will be changed.
   * @param status - New status for the payment.
   * @returns Observable indicating the success of the operation.
   */
  changePaymentStatus(id: any, status: any): Observable<any> {
    const url = this.apiEndpointsService.createUrlWithPathVariables('sales-management', [
      'sales',
      'change-payment-status',
      id,
    ]);
    return this.apiHttpService.put(url, { status });
  }

  /**
   * Retrieves payment chart data for a specific year and type.
   * @param year - Year for which the chart data is requested.
   * @param type - Type of chart data to retrieve.
   * @returns Observable containing the payment chart data.
   */
  getPaymentChartData(year: any, type: any): Observable<any> {
    const url = this.apiEndpointsService.createUrlWithQueryParameters(
      'sales-management/payments/chart',
      (qs: QueryStringParameters) => {
        if (year) qs.push('year', year);
        if (type !== null) qs.push('type', type);
      }
    );
    return this.apiHttpService.get(url);
  }

  /**
   * Builds a FormGroup for contract details.
   * @returns Form group for contract details.
   */
  buildContractDetailsFormGroup(): FormGroup {
    return this.fb.group(
      {
        id: [null],
        number: [null],
        constructionStartDate: [''],
        constructionEndDate: [''],
        contractDate: ['', [Validators.required]],
        amount: [
          null,
          [Validators.required, Validators.max(1000000000), NumberValidator.onlyNumbers, Validators.min(1)],
        ],
        summary: [null, [(control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 100)]],
      },
      {
        validator: DatesComparison('constructionStartDate', 'constructionEndDate', 'construction_date_validation'),
      }
    );
  }

  /**
   * Builds a FormGroup for payment details.
   * @returns Form group for payment details.
   */
  buildPaymentFormGroup(): FormGroup {
    return this.fb.group({
      id: [null],
      number: [null],
      amount: [null, [Validators.required, Validators.max(1000000000), NumberValidator.onlyNumbers, Validators.min(1)]],
      paymentDate: ['', Validators.required],
      issueDate: [''],
      status: [1, [Validators.required]],
      file: [null],
      comment: [null, [(control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 100)]],
    });
  }

  /**
   * Builds a FormGroup for agent details.
   * @returns Form group for agent details.
   */
  buildAgentFormGroup(): FormGroup {
    return this.fb.group({
      id: [null],
      number: [null],
      nameKanji: [
        null,
        [
          (control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 8),
          WhiteSpaceValidator.noWhiteSpace,
        ],
      ],
      familyNameKanji: [
        null,
        [
          (control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 8),
          WhiteSpaceValidator.noWhiteSpace,
        ],
      ],
      nameKatakana: [
        null,
        [
          (control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 8),
          WhiteSpaceValidator.noWhiteSpace,
        ],
      ],
      familyNameKatakana: [
        null,
        [
          (control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 8),
          WhiteSpaceValidator.noWhiteSpace,
        ],
      ],
      role: [null, [(control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 5)]],
      phoneNumber: [null, [(control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 15)]],
      email: [
        null,
        [
          emailValidator,
          Validators.minLength(6),
          (control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 200),
        ],
      ],
      comment: [null, [(control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 100)]],
    });
  }

  /**
   * Builds a FormGroup for business keyword details.
   * @returns Form group for business keyword details.
   */
  buildBusinessKeywordFormGroup(): FormGroup {
    return this.fb.group({
      id: [null],
      name: ['', [(control: AbstractControl) => FieldLengthValidator.maxNotRequired(control, 50)]],
    });
  }

  /**
   * Retrieves business keywords.
   * @param skipLoader - Flag to skip the loader.
   * @returns Observable containing business keywords data.
   */
  getBusinessKeyWords(skipLoader?: boolean): Observable<any> {
    const url = this.apiEndpointsService.createUrlWithQueryParameters(
      'sales-management/sales/business-keywords-filter'
    );
    if (skipLoader) return this.apiHttpService.get(url, { headers: { skip: 'true' } });
    return this.apiHttpService.get(url);
  }

  /**
   * Retrieves the default construction number.
   * @returns Observable containing the default construction number.
   */
  getDefaultConstructionNumber(): Observable<any> {
    const url = this.apiEndpointsService.createUrlWithPathVariables('sales-management', [
      'sales',
      'get-construction-number',
    ]);
    this.isConstructionNumberLoading = true;
    return this.apiHttpService.get(url, { headers: { skip: 'true' } }).pipe(
      finalize(() => {
        this.isConstructionNumberLoading = false;
      })
    );
  }

  /**
   * Checks the availability of a construction number.
   * @param data - Data containing company age and serial number.
   * @param saleId - ID of the sale to be checked.
   * @returns Observable indicating the availability of the construction number.
   */
  checkConstructionNumber(data: { companyAge: string; serialNumber: string }, saleId: number): Observable<any> {
    const url = this.apiEndpointsService.createUrl(`sales-management/sales/check-construction-number?saleId=${saleId}`);
    return this.apiHttpService.post(url, data, { headers: { skip: 'true' } });
  }

  /**
   * Retrieves the last construction date for a sale.
   * @param saleId - ID of the sale.
   * @returns Observable containing the last construction date.
   */
  getLastConstructionDate(saleId: number): Observable<any> {
    const url = this.apiEndpointsService.createUrl(`sales-management/sales/get-construction-date?saleId=${saleId}`);
    return this.apiHttpService.get(url, { headers: { skip: 'true' } });
  }
}
