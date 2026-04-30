import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  Body,
} from '@nestjs/common';

import { CustomersService } from './customer.service';

@Controller('customers')
export class CustomersController {
  constructor(
    private readonly service: CustomersService,
  ) {}

  @Get()
  getAll() {
    return this.service.getAll();
  }

  @Post()
  add(@Body() body) {
    return this.service.add(body);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.delete(Number(id));
  }
}