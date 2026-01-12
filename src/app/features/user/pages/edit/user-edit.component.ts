import { Component, inject } from '@angular/core';
import { ActivatedRoute, Params, Router } from '@angular/router';

import { UserFormComponent } from '../../components/user-form/user-form.component';
import { UserRequestDto } from '../../dtos/user-request.dto';
import { UserStatus } from '../../enums/user-status.enum';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-user-edit-page',
  standalone: true,
  imports: [UserFormComponent],
  templateUrl: './user-edit.component.html',
  styleUrl: './user-edit.component.css',
})
export class UserEditComponent {
  private readonly id = inject(ActivatedRoute).snapshot.paramMap.get('id') ?? 'unknown';

  formState: UserRequestDto = {
    name: 'Usuário',
    email: 'usuario@example.com',
    status: UserStatus.Active,
    skills: ['Angular'],
    bio: 'Exemplo de dados pré-carregados',
  };

  constructor(private readonly userService: UserService, private readonly router: Router) {}

  async handleSave(payload: UserRequestDto): Promise<void> {
    await this.userService.update(this.id, payload);
    this.router.navigate(['/users']);
  }

  handleCancel(): void {
    this.router.navigate(['/users']);
  }
}
