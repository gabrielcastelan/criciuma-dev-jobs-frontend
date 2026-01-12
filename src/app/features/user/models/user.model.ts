import { UserStatus } from '../enums/user-status.enum';

export interface User {
  id: string;
  name: string;
  email: string;
  status: UserStatus;
  skills: string[];
}
