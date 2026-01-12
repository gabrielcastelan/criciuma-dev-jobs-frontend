import { User } from './user.model';

export interface UserProfile extends User {
  bio?: string;
  availability?: string;
  links?: string[];
}
