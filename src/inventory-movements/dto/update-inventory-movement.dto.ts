import { PartialType } from '@nestjs/mapped-types';
import { CreateScheduleDto } from './create-inventory-movement.dto';

export class UpdateInventoryMovementDto extends PartialType(CreateScheduleDto) {}
