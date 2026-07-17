import { Routes } from '@angular/router';
import {authGuard, guestGuard} from '@core/guard/auth.guard';
import {AppointmentListComponent} from '@features/appointment/pages/home/appointment-list.component';
import {CreateAppointmentComponent} from '@features/appointment/pages/create/create-appointment.component';

export const routes: Routes = [
  { path: '', redirectTo: 'sign', pathMatch: 'full' },
  {
    path: 'sign',
    loadComponent: () =>
      import('@features/auth/sign.component').then(m => m.SignComponent)
  },
  {
    path: 'home',
    loadComponent: () =>
      import('@features/home/home.component').then(m => m.HomeComponent),
    canActivate: [authGuard]
  },
  { path: 'doctors',
    loadComponent: () =>
      import('@features/doctor/doctor.component').then(m => m.DoctorsComponent),
    canActivate: [authGuard]
  },
  {
    path: 'appointments',
    component: AppointmentListComponent,
    canActivate: [authGuard]
  },
  {
    path: 'appointments/new',
    component: CreateAppointmentComponent,
    canActivate: [authGuard]
  },
  { path: '**', redirectTo: 'sign' },
];
