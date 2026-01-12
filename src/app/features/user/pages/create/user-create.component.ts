import { Component } from '@angular/core';
import { Router } from '@angular/router';

import { UserFormComponent } from '../../components/user-form/user-form.component';
import { UserRequestDto } from '../../dtos/user-request.dto';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-user-create-page',
  standalone: true,
  imports: [UserFormComponent],
  templateUrl: './user-create.component.html',
  styleUrl: './user-create.component.css'
})
export class UserCreateComponent {
  constructor(
    private readonly userService: UserService,
    private readonly router: Router
  ) {}

  async handleSave(payload: UserRequestDto): Promise<void> {
    await this.userService.create(payload);
    this.router.navigate(['/users']);
  }

  handleCancel(): void {
    this.router.navigate(['/users']);
  }
}
