import { Injectable } from '@angular/core';

import { HttpService } from '../../../core/services/http.service';
import { UserRequestDto } from '../dtos/user-request.dto';
import { User } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class UserService {
  constructor(private readonly http: HttpService) {}

  list(): Promise<User[]> {
    return this.http.get<User[]>('/users');
  }

  create(payload: UserRequestDto): Promise<User> {
    return this.http.post<User, UserRequestDto>('/users', payload);
  }

  update(id: string, payload: UserRequestDto): Promise<User> {
    return this.http.put<User, UserRequestDto>(`/users/${id}`, payload);
  }
}

