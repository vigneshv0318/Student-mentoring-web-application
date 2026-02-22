


// import { Routes } from '@angular/router';
// import { AuthGuard } from './core/guards/auth.guard';

// export const routes: Routes = [
//   { path: '', redirectTo: '/home', pathMatch: 'full' },

//   {
//     path: 'home',
//     loadComponent: () =>
//       import('./features/home/home.component').then((m) => m.HomeComponent),
//   },
//   {
//     path: 'staff-register',
//     loadComponent: () =>
//       import('./features/auth/staff-register/staff-register.component').then(
//         (m) => m.StaffRegisterComponent
//       ),
//   },
//   {
//     path: 'staff-login',
//     loadComponent: () =>
//       import('./features/auth/staff-login/staff-login.component').then(
//         (m) => m.StaffLoginComponent
//       ),
//   },
//   {
//     path: 'student-portal',
//     loadComponent: () =>
//       import('./features/auth/student-login/student-login.component').then(
//         (m) => m.StudentLoginComponent
//       ),
//   },
//   {
//     path: 'dashboard',
//     loadComponent: () =>
//       import('./features/dashboard.component').then((m) => m.DashboardComponent),
//     canActivate: [AuthGuard],
//   },
//   {
//     path: 'students',
//     loadComponent: () =>
//       import('./features/student-list.component').then(
//         (m) => m.StudentListComponent
//       ),
//     canActivate: [AuthGuard],
//   },
//   {
//     path: 'students/add',
//     loadComponent: () =>
//       import('./features/student-form.component').then(
//         (m) => m.StudentFormComponent
//       ),
//     canActivate: [AuthGuard],
//   },
//   {
//     path: 'students/edit/:id',
//     loadComponent: () =>
//       import('./features/edit-student.component').then(
//         (m) => m.EditStudentComponent
//       ),
//     canActivate: [AuthGuard],
//   },
//   {
//     path: 'reports',
//     loadComponent: () =>
//       import('./features/report.component').then(
//         (m) => m.ReportComponent
//       ),
//     canActivate: [AuthGuard],
//   },
//   {
//     path: 'profile',
//     loadComponent: () =>
//       import('./features/profile.component').then((m) => m.ProfileComponent),
//     canActivate: [AuthGuard],
//   },
//   { path: '**', redirectTo: '/home' },
// ];



import { MainLayoutComponent } from './features/main-layout.component';
import { Routes } from '@angular/router';
 import { AuthGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [AuthGuard],
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/dashboard.component').then(m => m.DashboardComponent),
      },
      {
        path: 'students',
        loadComponent: () =>
          import('./features/student-list.component').then(m => m.StudentListComponent),
      },
      {
        path: 'students/add',
        loadComponent: () =>
          import('./features/student-form.component').then(m => m.StudentFormComponent),
      },
      {
        path: 'students/edit/:id',
        loadComponent: () =>
          import('./features/edit-student.component').then(m => m.EditStudentComponent),
      },
      {
        path: 'reports',
        loadComponent: () =>
          import('./features/report.component').then(m => m.ReportComponent),
      },
      {
        path: 'profile',
        loadComponent: () =>
          import('./features/profile.component').then(m => m.ProfileComponent),
      },
      // {
      //   path: 'logout',
      //   loadComponent: () =>
      //     import('./features/logout.component').then(m => m.LogoutComponent),
      // },
    ],
  },
  {
    path: 'home',
    loadComponent: () =>
      import('./features/home/home.component').then(m => m.HomeComponent),
  },
  // add your other public routes here, e.g., login, register, etc.

  {
    path: 'staff-register',
    loadComponent: () =>
      import('./features/auth/staff-register/staff-register.component').then(
        (m) => m.StaffRegisterComponent
      ),
  },
  {
    path: 'staff-login',
    loadComponent: () =>
      import('./features/auth/staff-login/staff-login.component').then(
        (m) => m.StaffLoginComponent
      ),
  },
  {
    path: 'student-portal',
    loadComponent: () =>
      import('./features/auth/student-login/student-login.component').then(
        (m) => m.StudentLoginComponent
      ),
  },
  
  { path: '**', redirectTo: '/home' },
];
