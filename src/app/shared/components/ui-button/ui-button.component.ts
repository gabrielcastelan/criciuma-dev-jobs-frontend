import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';

type ButtonVariant = 'primary' | 'secondary' | 'outline';

@Component({
  selector: 'app-ui-button',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './ui-button.component.html',
  styleUrl: './ui-button.component.css',
})
export class UiButtonComponent {
  @Input() variant: ButtonVariant = 'primary';
  @Input() link?: string;
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
  @Output() clicked = new EventEmitter<MouseEvent>();

  get variantClass(): string {
    return `variant-${this.variant}`;
  }

  onClick(event: MouseEvent): void {
    this.clicked.emit(event);
  }
}
