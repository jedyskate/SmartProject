import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home').then(m => m.Home),
    title: 'SmartConfig - Home',
  },
  {
    path: 'hello-world',
    loadComponent: () => import('./features/hello-world/hello-world').then(m => m.HelloWorld),
    title: 'SmartConfig - Hello World',
  },
  {
    path: 'user-configs/search',
    loadComponent: () => import('./features/user-configs/user-config-search/user-config-search').then(m => m.UserConfigSearch),
    title: 'SmartConfig - User Configs',
  },
  {
    path: 'user-configs/create',
    loadComponent: () => import('./features/user-configs/user-config-form/user-config-form').then(m => m.UserConfigForm),
    title: 'SmartConfig - Create User Config',
  },
  {
    path: 'user-configs/:identifier/edit',
    loadComponent: () => import('./features/user-configs/user-config-form/user-config-form').then(m => m.UserConfigForm),
    title: 'SmartConfig - Edit User Config',
  },
  { path: '**', redirectTo: '' },
];
