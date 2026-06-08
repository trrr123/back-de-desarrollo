import { Component } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { PanelMenu } from 'primeng/panelmenu';

@Component({
  selector: 'app-aside',
  standalone: true,
  imports: [PanelMenu],
  templateUrl: './aside.html',
  styleUrl: './aside.css'
})
export class Aside {
  items: MenuItem[] | undefined;
  
  ngOnInit() {
    this.items = [
      {
        label: 'Estudiantes',
        icon: 'pi pi-fw pi-users',
      },
      {
        label: 'Acudientes',
        icon: 'pi pi-fw pi-id-card',
      },
      {
        label: 'Grupos',
        icon: 'pi pi-fw pi-th-large',
      },
      {
        label: 'Cursos',
        icon: 'pi pi-fw pi-book',
      },
      {
        label: 'Matrículas',
        icon: 'pi pi-fw pi-file',
      },
      {
        label: 'Asistencias',
        icon: 'pi pi-fw pi-calendar',
      },
      {
        label: 'Calificaciones',
        icon: 'pi pi-fw pi-star',
      },
      {
        label: 'Pagos',
        icon: 'pi pi-fw pi-money-bill',
      }
    ];
  }
}