// import { Component } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
// import { Router, ActivatedRoute } from '@angular/router';
// import { MatCardModule } from '@angular/material/card';
// import { MatFormFieldModule } from '@angular/material/form-field';
// import { MatInputModule } from '@angular/material/input';
// import { MatButtonModule } from '@angular/material/button';
// import { MatIconModule } from '@angular/material/icon';
// import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
// import { HeaderComponent } from '../../../shared/layout/header/header.component';
// import { AuthService } from '../../../core/services/auth.service';

// @Component({
//   selector: 'app-staff-login',
//   standalone: true,
//   imports: [
//     CommonModule,
//     ReactiveFormsModule,
//     MatCardModule,
//     MatFormFieldModule,
//     MatInputModule,
//     MatButtonModule,
//     MatIconModule,
//     MatSnackBarModule,
//     HeaderComponent
//   ],
//   template: `
//     <app-header></app-header>

//     <div class="login-container">
//       <mat-card class="login-card">
//         <mat-card-header>
//           <mat-icon mat-card-avatar>admin_panel_settings</mat-icon>
//           <mat-card-title>Staff Login</mat-card-title>
//           <mat-card-subtitle>Department of AI & ML</mat-card-subtitle>
//         </mat-card-header>

//         <mat-card-content>
//           <form [formGroup]="loginForm" (ngSubmit)="onSubmit()">
//             <mat-form-field appearance="outline">
//               <mat-label>Email</mat-label>
//               <input matInput type="email" formControlName="email" required>
//               <mat-icon matSuffix>email</mat-icon>
//               <mat-error *ngIf="loginForm.get('email')?.hasError('required')">
//                 Email is required
//               </mat-error>
//               <mat-error *ngIf="loginForm.get('email')?.hasError('email')">
//                 Please enter a valid email
//               </mat-error>
//             </mat-form-field>

//             <mat-form-field appearance="outline">
//               <mat-label>Password</mat-label>
//               <input matInput [type]="hidePassword ? 'password' : 'text'" formControlName="password" required>
//               <button mat-icon-button matSuffix (click)="hidePassword = !hidePassword" type="button">
//                 <mat-icon>{{ hidePassword ? 'visibility_off' : 'visibility' }}</mat-icon>
//               </button>
//               <mat-error *ngIf="loginForm.get('password')?.hasError('required')">
//                 Password is required
//               </mat-error>
//             </mat-form-field>

//             <button mat-raised-button color="primary" type="submit" [disabled]="!loginForm.valid || loading" class="login-button">
//               <mat-icon *ngIf="loading">refresh</mat-icon>
//               {{ loading ? 'Signing In...' : 'Sign In' }}
//             </button>
//           </form>
//         </mat-card-content>

        
//   `,
//   styles: [`
//     .login-container {
//       min-height: calc(100vh - 64px);
//       display: flex;
//       align-items: center;
//       justify-content: center;
//       background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
//       padding: 20px;
//     }

//     .login-card {
//       width: 100%;
//       max-width: 400px;
//       padding: 20px;
//     }

//     mat-form-field {
//       width: 100%;
//       margin-bottom: 16px;
//     }

//     .login-button {
//       width: 100%;
//       height: 48px;
//       margin-top: 16px;
//     }

//     .demo-credentials {
//       text-align: center;
//       padding: 16px;
//       background: #f5f5f5;
//       border-radius: 4px;
//       margin-top: 16px;
//     }

//     .demo-credentials p {
//       margin: 4px 0;
//       font-size: 0.9rem;
//     }

//     .demo-credentials p:first-child {
//       font-weight: 500;
//       margin-bottom: 8px;
//     }
//   `]
// })
// export class StaffLoginComponent {
//   loginForm: FormGroup;
//   hidePassword = true;
//   loading = false;
//   returnUrl: string;

//   constructor(
//     private fb: FormBuilder,
//     private authService: AuthService,
//     private router: Router,
//     private route: ActivatedRoute,
//     private snackBar: MatSnackBar
//   ) {
//     this.loginForm = this.fb.group({
//       email: ['', [Validators.required, Validators.email]],
//       password: ['', Validators.required]
//     });

//     this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/dashboard';
//   }

//   onSubmit(): void {
//     if (this.loginForm.valid) {
//       this.loading = true;
//       const { email, password } = this.loginForm.value;

//       this.authService.login(email, password).subscribe({
//         next: (response) => {
//           this.loading = false;
//           this.snackBar.open(`Welcome, ${response.user.name}!`, 'Close', {
//             duration: 3000,
//             panelClass: ['success-snackbar']
//           });
//           this.router.navigate([this.returnUrl]);
//         },
//         error: (error) => {
//           this.loading = false;
//           this.snackBar.open(
//             error.error?.error || 'Login failed. Please check your credentials.',
//             'Close',
//             {
//               duration: 5000,
//               panelClass: ['error-snackbar']
//             }
//           );
//         }
//       });
//     }
//   }
// }

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { HeaderComponent } from '../../../shared/layout/header/header.component';
import { AuthService } from '../../../core/services/auth.service';


@Component({
  selector: 'app-staff-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    HeaderComponent
  ],
  template: `

  <app-header></app-header>
  
  <div class="animated-bg"></div>

  <div class="login-form-container">
    <div class="login-container">
      <mat-card class="login-card glassmorphic">
        <mat-card-header>
          <mat-icon mat-card-avatar>admin_panel_settings</mat-icon>
          <mat-card-title>Staff Login</mat-card-title>
          <mat-card-subtitle>Department of AI & ML</mat-card-subtitle>
        </mat-card-header>

        <mat-card-content>
          <form [formGroup]="loginForm" (ngSubmit)="onSubmit()">
            <mat-form-field appearance="outline">
              <mat-label>Email</mat-label>
              <input matInput type="email" formControlName="email" required>
              <mat-icon matSuffix>email</mat-icon>
              <mat-error *ngIf="loginForm.get('email')?.hasError('required')">
                Email is required
              </mat-error>
              <mat-error *ngIf="loginForm.get('email')?.hasError('email')">
                Please enter a valid email
              </mat-error>
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>Password</mat-label>
              <input matInput [type]="hidePassword ? 'password' : 'text'" formControlName="password" required>
              <button mat-icon-button matSuffix (click)="hidePassword = !hidePassword" type="button">
                <mat-icon>{{ hidePassword ? 'visibility_off' : 'visibility' }}</mat-icon>
              </button>
              <mat-error *ngIf="loginForm.get('password')?.hasError('required')">
                Password is required
              </mat-error>
            </mat-form-field>

            <button mat-raised-button color="primary" type="submit" [disabled]="!loginForm.valid || loading" class="login-button">
              <mat-icon *ngIf="loading" class="spin">refresh</mat-icon>
              {{ loading ? 'Signing In...' : 'Sign In' }}
            </button>
          </form>
        </mat-card-content>
      </mat-card>
    </div>
  </div>
  

  `,
  styles: [`
    input:focus, .mat-input-element:focus {
  box-shadow: 0 0 12px #22d2a070, 0 1px 6px #0fabbc30;
  border-color: #7be7f9;
  outline: none;
}

    .animated-bg {
  position: fixed;
  inset: 0;
  z-index: 0;
  // background: linear-gradient(270deg, #f109bbff, #10ef1bff, );
  //  background: linear-gradient(270deg, #667eea, #22d2a0, #764ba2, #667eea);
  background: url('/assets/ai4-bg.jpg') no-repeat center center fixed;
  background-size: cover;
  filter: brightness(0.95) contrast(1.1);
  
   animation: GradientShift 3s ease infinite;
}
  app-header, .header, .navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  width: 100vw;
  z-index: 1000;
  background: rgba(18, 25, 32, 0.95); /* Semi-transparent dark background for contrast */
  color: #fff;
  box-shadow: 0 2px 8px rgba(0,0,0,0.15);
  backdrop-filter: saturate(180%) blur(20px); /* Optional blur for modern look */
}

/* Padding on body or main content to avoid being hidden under fixed header */
body, .main-content {
  padding-top: 64px; /* Adjust to your actual header height */
}


@keyframes GradientShift {
  0%{background-position:0% 50%;}
  50%{background-position:100% 50%;}
  100%{background-position:0% 50%;}
}

.login-form-container {
  position: relative;
  z-index: 10;
  min-height: calc(100vh - 64px);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 16px;
}

.login-container {
  max-width: 420px;
  width: 100%;
}

.login-card.glassmorphic {
  background: rgba(247, 242, 242, 0.92);
  backdrop-filter: blur(14px) saturate(150%);
  -webkit-backdrop-filter: blur(14px) saturate(150%);
  border-radius: 24px;
  border: 1.5px solid rgba(255,255,255,0.32);
  box-shadow: 0 12px 48px rgba(35, 47, 62, 0.15);
  transition: box-shadow 0.3s ease;
}

.login-card.glassmorphic:hover {
  box-shadow: 0 20px 110px rgba(238, 10, 40, 0.3);
}

mat-form-field {
  width: 100%;
  margin-bottom: 16px;
  transition: box-shadow 0.25s ease;
}

// mat-form-field.mat-focused {
//   box-shadow: 0 0 12px #2e68ff96;
//   border-color: #2e68ff;
// }

.login-button {
  width: 100%;
  height: 48px;
  margin-top: 16px;
  border-radius: 14px;
  background: linear-gradient(90deg,#667eea 70%,#764ba2 130%);
  box-shadow: 0 2px 16px rgba(118,75,162,0.45);
  font-weight: 600;
  letter-spacing: 0.03em;
  font-size: 1.1rem;
  transition: background 0.25s, box-shadow 0.2s ease, transform 0.15s ease;
}

.login-button:hover:enabled {
  background: linear-gradient(100deg,#764ba2, #68ea66ff 90%);
  transform: translateY(-2px) scale(1.05);
  box-shadow: 0 10px 48px #764ba288;
}

.spin {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0%   { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

      
  `]
})
export class StaffLoginComponent {
  loginForm: FormGroup;
  hidePassword = true;
  loading = false;
  returnUrl: string;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute,
    private snackBar: MatSnackBar
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });

    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/dashboard';
  }

  onSubmit(): void {
    if (this.loginForm.valid) {
      this.loading = true;
      const { email, password } = this.loginForm.value;
      

      this.authService.login(email, password).subscribe({
        next: (response) => {
          this.loading = false;
          if (response.token) {
            
            localStorage.setItem('authToken', response.token);
            if (response.user?.name) {
      localStorage.setItem('staffname', response.user.name);
    }
            
          }
         this.snackBar.open(`Welcome, ${response.user?.name || 'User'}!`, 'Close', {
          

            duration: 3000,
            panelClass: ['success-snackbar']
          });
          this.router.navigate([this.returnUrl]);
        },
        error: (error) => {
          this.loading = false;
          this.snackBar.open(
            error.error?.error || 'Login failed. Please check your credentials.',
            'Close',
            {
              duration: 5000,
              panelClass: ['error-snackbar']
            }
          );
        }
      });
    }
  }
}
