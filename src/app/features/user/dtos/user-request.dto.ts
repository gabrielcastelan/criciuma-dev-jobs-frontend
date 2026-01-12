import { UserStatus } from '../enums/user-status.enum';

export interface UserRequestDto {
  name: string;
  email: string;
  status: UserStatus;
  skills?: string[];
  bio?: string;
}
