import { Injectable } from '@angular/core';
import { map } from 'rxjs';
import { QueryStringParameters } from 'src/app/core/api/query-string-parameters';
import { ApiEndpointsService } from 'src/app/core/services/api-endpoints.service';
import { ApiHttpService } from 'src/app/core/services/api-http.service';
import { customerDetailsAdapter } from '../shared/adapters/customer-details-adapter';

/**
 * Service for managing customer-related operations.
 */
@Injectable({
  providedIn: 'root',
})
export class CustomersManagementService {
  constructor(
    private apiHttpService: ApiHttpService,
    private apiEndpointsService: ApiEndpointsService
  ) {}

  /**
   * Gets a list of customers with optional pagination and filtering.
   * @param {number} [page] Page number for pagination.
   * @param {*} [filterObj] Object containing filters for the request.
   * @returns {*} Observable with the customer list.
   */
  getCustomersManagementList(page?: number, filterObj?: any) {
    const url = this.apiEndpointsService.createUrlWithQueryParameters(
      'customers-management/customer',
      (qs: QueryStringParameters) => {
        for (let key in filterObj) {
          if (filterObj[key]) {
            qs.push(`filter[${key}]`, `${filterObj[key]}`);
          }
        }
        if (page) qs.push('page', page);
      }
    );
    return this.apiHttpService.get(url);
  }

  /**
   * Gets details of a specific customer with optional pagination.
   * @param {number} id Customer ID.
   * @param {number} [page=1] Page number for pagination.
   * @returns {*} Observable with the customer details.
   */
  getCustomerDetails(id, page = 1) {
    const url = this.apiEndpointsService.createUrlWithQueryParameters(
      'customers-management/customer/' + id,
      (qs: QueryStringParameters) => {
        qs.push('page', page);
      }
    );
    return this.apiHttpService.get(url);
  }

  /**
   * Creates a new customer.
   * @param {*} customer Customer data.
   * @returns {*} Observable with the created customer details.
   */
  createCustomer(customer) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('customers-management', ['customer']);
    return this.apiHttpService.post(url, customer);
  }

  /**
   * Edits an existing customer.
   * @param {number} id Customer ID.
   * @param {*} customer Updated customer data.
   * @returns {*} Observable with the updated customer details.
   */
  editCustomer(id, customer) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('customers-management', ['customer', id]);
    return this.apiHttpService.put(url, customer).pipe(map(res => customerDetailsAdapter(res)));
  }

  /**
   * Deletes a customer.
   * @param {number} id Customer ID.
   * @returns {*} Observable indicating the success of the deletion.
   */
  deleteCustomer(id) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('customers-management', ['customer', id]);
    return this.apiHttpService.delete(url);
  }

  /**
   * Exports the list of customers to Excel.
   * @returns {*} Observable with the exported customer list.
   */
  exportCustomersList() {
    const url = this.apiEndpointsService.createUrlWithPathVariables('customers-management', [
      'customer',
      'exportCustomerList',
    ]);
    const options = { observe: 'response', responseType: 'blob' };
    return this.apiHttpService.get(url, options);
  }

  /**
   * Adds a new category for customers.
   * @param {{ name: string; parentId: number }} data Category data.
   * @returns {*} Observable with the added category details.
   */
  addCategory(data: { name: string; parentId: number }) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('customers-management', [
      'category-settings',
      'category',
    ]);
    return this.apiHttpService.post(url, data);
  }

  /**
   * Edits an existing category for customers.
   * @param {number} id Category ID.
   * @param {number} parentId Parent category ID.
   * @param {*} data Updated category data.
   * @returns {*} Observable with the updated category details.
   */
  editCategory(id: number, parentId: number, data) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('customers-management', [
      'category-settings',
      'category',
      id,
    ]);
    return this.apiHttpService.put(url, { ...data, parentId });
  }

  /**
   * Deletes a category for customers.
   * @param {number} id Category ID.
   * @returns {*} Observable indicating the success of the deletion.
   */
  deleteCategory(id: number) {
    const url = this.apiEndpointsService.createUrlWithPathVariables('customers-management', [
      'category-settings',
      'category',
      id,
    ]);
    return this.apiHttpService.delete(url);
  }

  /**
   * Gets the first page of customer categories.
   * @param {number} page Page number for pagination.
   * @returns {*} Observable with the customer categories.
   */
  getCategoriesOne(page: number) {
    const url = this.apiEndpointsService.createUrl(`customers-management/category-settings?page=${page}`);
    return this.apiHttpService.get(url, {
      headers: { skip: 'true' },
    });
  }

  /**
   * Gets the children categories of a specific category.
   * @param {number} id Category ID.
   * @param {number} page Page number for pagination.
   * @returns {*} Observable with the children categories.
   */
  getCategoryChildren(id: number, page: number) {
    const url = this.apiEndpointsService.createUrl(
      `customers-management/category-settings/get-children-category/${id}?page=${page}`
    );
    return this.apiHttpService.get(url, {
      headers: { skip: 'true' },
    });
  }

  /**
   * Searches for categories based on a filter.
   * @param {string} filter Category name filter.
   * @returns {*} Observable with the search results.
   */
  searchCategory(filter) {
    const url = this.apiEndpointsService.createUrl(
      `customers-management/category-settings/search-categories?category-name=${filter}`
    );
    return this.apiHttpService.get(url, {
      headers: { skip: 'true' },
    });
  }
}
