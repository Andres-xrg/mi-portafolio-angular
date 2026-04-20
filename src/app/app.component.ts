import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

// 1. Importación de componentes globales y de sección
import { HeaderComponent } from './components/header/header.component';
import { HeroComponent } from './components/hero/hero.component';
import { ProjectsComponent } from './components/projects/projects.component';

@Component({
  selector: 'app-root',
  standalone: true,
  // 2. Registro de los componentes para que Angular los reconozca en el HTML
  imports: [
    RouterOutlet, 
    HeaderComponent, 
    HeroComponent, 
    ProjectsComponent // <-- No olvides este para que se vean tus proyectos
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Andrés | Portafolio';
}
