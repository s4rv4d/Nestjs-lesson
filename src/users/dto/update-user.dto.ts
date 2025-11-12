import { CreateUserDTO } from './create-user.dto';
import { PartialType } from '@nestjs/mapped-types';

// eslint-disable-next-line @typescript-eslint/no-unsafe-call
export class UpdateUserDTO extends PartialType(CreateUserDTO) {}
