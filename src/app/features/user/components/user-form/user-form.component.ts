import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { UserRequestDto } from '../../dtos/user-request.dto';
import { UserStatus } from '../../enums/user-status.enum';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-form.component.html',
  styleUrl: './user-form.component.css',
})
export class UserFormComponent implements OnChanges {
  @Input() value: UserRequestDto = {
    name: '',
    email: '',
    status: UserStatus.Active,
    skills: [],
    bio: '',
  };

  @Output() save = new EventEmitter<UserRequestDto>();
  @Output() cancel = new EventEmitter<void>();

  skillsText = '';
  readonly statuses = Object.values(UserStatus);

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['value']) {
      this.skillsText = (this.value.skills ?? []).join(', ');
    }
  }

  onSubmit(): void {
    const skills = this.skillsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    this.save.emit({ ...this.value, skills });
  }
}
