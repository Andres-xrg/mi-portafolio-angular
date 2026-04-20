import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  standalone: true,
  templateUrl: './projects.component.html',
  styles: ``
})
export class ProjectsComponent {
  // Tus proyectos reales de las fotos
  proyectosLista = [
    {
      titulo: 'FortiGuard Interface',
      desc: 'Interfaz de ciberseguridad con diseño oscuro moderno.',
      imagen: 'assets/projects/fortiguard.jpg',
      tags: ['UI', 'Modern', 'Dark']
    },
    {
      titulo: 'Tesla Model S Clone',
      desc: 'Réplica de la experiencia de usuario de Tesla.',
      imagen: 'assets/projects/tesla.jpg',
      tags: ['Responsive', 'UX']
    },
    {
      titulo: 'Nike Store Concept',
      desc: 'Catálogo de productos deportivo de alta gama.',
      imagen: 'assets/projects/nike.jpg',
      tags: ['E-commerce', 'Frontend']
    }
  ];
}