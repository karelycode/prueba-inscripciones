import { Routes } from '@angular/router';

/** Rutas de la aplicación. Cualquier ruta desconocida redirige a "Mis cursos". */
export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'mis-cursos' },
  {
    path: 'mis-cursos',
    title: 'Mis cursos',
    loadComponent: () =>
      import('./features/inscriptions/pages/inscriptions-page/inscriptions-page').then(
        (m) => m.InscriptionsPage,
      ),
  },
  { path: '**', redirectTo: 'mis-cursos' },
];
