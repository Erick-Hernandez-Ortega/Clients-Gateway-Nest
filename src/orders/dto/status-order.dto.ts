import { OrderStatus, OrderStatusList } from '../enums/order.enum';
import { IsEnum, IsOptional } from 'class-validator';

export class StatusOrderDto {
  @IsOptional()
  @IsEnum(OrderStatusList)
  status: OrderStatus;
}
