import { InjectionToken } from '@angular/core';
import { SaleStatus } from '../../interfaces/sale.interface';
/**
 * @fileoverview Example of using InjectionToken in Angular for Dependency Injection.
 * @typedef {import('./path-to-sale.interface').SaleStatus} SaleStatus
 */

/**
 * Injection token to identify and locate the SaleStatus dependency.
 * @type {InjectionToken<SaleStatus>}
 *
 * @description Example module or component providing SALE_TOKEN with a concrete implementation.
 * @example
 * providers: [
 *   {
 *     provide: SALE_TOKEN,
 *     useExisting: SaleAcceptedComponent,
 *   },
 * ]
 */
export const SALE_TOKEN: InjectionToken<SaleStatus> = new InjectionToken<SaleStatus>('SALE_TOKEN');
