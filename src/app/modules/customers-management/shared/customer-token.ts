import { InjectionToken } from '@angular/core';
import { CustomerComponent } from '../interfaces/customer-component.interface';

export const CUSTOMER_COMPONENT_TOKEN = new InjectionToken<CustomerComponent>('CHILD_COMPONENT');
