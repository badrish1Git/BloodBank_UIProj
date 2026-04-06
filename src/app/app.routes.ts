import { Routes } from '@angular/router';
import { CreateOrderComponent } from './features/create-order/create-order';
import { PaymentComponent } from './features/payment/payment';
import { PaymentSuccessComponent } from './features/payment-success/payment-success';

export const routes: Routes = [
  {
    path: 'auth',
    loadChildren: () =>
      import('./features/auth/auth.module').then(m => m.AuthModule)
  },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./features/dashboard/dashboard').then(m => m.DashboardComponent)
  },

  {
  path: 'payment-success',
  component: PaymentSuccessComponent
},

   { path: 'payment', 
    component: PaymentComponent 
  },
  
  
  { path: 'create-order', 
    component: CreateOrderComponent 
  },
  

  {
    path: '',
    redirectTo: 'auth/login',
    pathMatch: 'full'
  },
  // ❗ ALWAYS KEEP WILDCARD LAST
  {
    path: '**',
    redirectTo: 'auth/login'
  }
];