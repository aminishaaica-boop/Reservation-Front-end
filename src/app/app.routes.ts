import { Routes } from '@angular/router';
import { AuthLayout } from './layout/auth-layout/auth-layout';
import { MainLayout } from './layout/main-layout/main-layout';
import { User } from './features/components/user/user';
import { ReservationForm } from './features/components/reservation-form/reservation-form';
import { ReservationList } from './features/reservation-list/reservation-list';


export const routes: Routes = [
  { path: '', redirectTo: 'user', pathMatch: 'full' },

  // user (login/register) page
  {
    path: '',
    component: AuthLayout,
    children: [
      { path: 'user', component: User }
    ]
  },

  // dashboard, form and edit pages
  {
    path: '',
    component: MainLayout,
    children: [
      { path: 'dashboard', component: ReservationList },
      { path: 'reservation-form', component: ReservationForm },
      { path: 'reservation-form/:id', component: ReservationForm }
    ]
  },

  { path: '**', redirectTo: 'user' }
];