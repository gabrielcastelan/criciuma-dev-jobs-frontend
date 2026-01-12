import { CommonModule } from '@angular/common';
import { Component, Signal, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { PaginatedResponse } from '../../../../core/models/pagination.model';
import { UserStatus } from '../../enums/user-status.enum';
import { User } from '../../models/user.model';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-user-list-page',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.css'
})
export class UserListComponent {
  private readonly fallbackUsers: User[] = [
    {
      id: 'sample-1',
      name: 'Maria Dev',
      email: 'maria@example.com',
      status: UserStatus.Active,
      skills: ['Angular', 'Typescript']
    },
    {
      id: 'sample-2',
      name: 'João Front',
      email: 'joao@example.com',
      status: UserStatus.Inactive,
      skills: ['UI', 'Design System']
    }
  ];

  private readonly usersState = signal<User[]>(this.fallbackUsers);

  users: Signal<User[]> = computed(() => this.usersState());

  constructor(private readonly userService: UserService) {
    this.loadUsers();
  }

  private async loadUsers(): Promise<void> {
    try {
      const response = await this.userService.list();
      this.usersState.set(this.mapResponse(response));
    } catch {
      this.usersState.set(this.fallbackUsers);
    }
  }

  private mapResponse(response: User[] | PaginatedResponse<User>): User[] {
    if (Array.isArray(response)) {
      return response;
    }

    return response.data;
  }
}
