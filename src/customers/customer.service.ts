import { Injectable } from '@nestjs/common';
import { Customer } from './customer.interface';

@Injectable()
export class CustomersService {
  private customers: Customer[] = [];
  private id = 1;

  getAll(): Customer[] {
    return this.customers;
  }

  add(customer: Omit<Customer, 'id'>): Customer {
    const newCustomer: Customer = {
      id: this.id++,
      ...customer,
    };

    this.customers.push(newCustomer);
    return newCustomer;
  }

  delete(id: number) {
    this.customers = this.customers.filter(
      (item) => item.id !== id,
    );

    return { message: 'Deleted Successfully' };
  }
}