import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { UiButtonComponent } from './shared/components/ui-button/ui-button.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterOutlet, UiButtonComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class AppComponent {}
