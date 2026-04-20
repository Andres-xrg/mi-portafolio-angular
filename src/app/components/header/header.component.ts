import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // Importante para el *ngIf

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  isLightMode = false;

  // Al iniciar, revisamos si ya tenía el modo claro guardado
  constructor() {
    if (typeof localStorage !== 'undefined' && localStorage.getItem('theme') === 'light') {
      this.isLightMode = true;
      document.body.classList.add('light-mode');
    }
  }

  toggleTheme() {
  this.isLightMode = !this.isLightMode;
  const root = document.documentElement; // Usamos el documentElement (html)
  
  if (this.isLightMode) {
    root.classList.add('light-mode');
    localStorage.setItem('theme', 'light');
  } else {
    root.classList.remove('light-mode');
    localStorage.setItem('theme', 'dark');
  }
}
}