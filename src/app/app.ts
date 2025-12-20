import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  readonly appTitle = 'Criciúma Devs Jobs';
  readonly navLinks = [
    { label: 'Usuários', path: '/users' },
    { label: 'Criar usuário', path: '/users/create' }
  ];
}
