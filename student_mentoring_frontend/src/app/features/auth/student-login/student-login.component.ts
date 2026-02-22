import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { HeaderComponent } from '../../../shared/layout/header/header.component';
import { AuthService } from '../../../core/services/auth.service';
import { Student } from '../../../core/services/student.service';

@Component({
  selector: 'app-student-login',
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
<div class="student-portal-container">
  <mat-card class="student-portal-card glassmorphic">
   
        <mat-card-header>
          <mat-icon mat-card-avatar>school</mat-icon>
          <mat-card-title>Student Portal</mat-card-title>
          <mat-card-subtitle>View Your Academic Information</mat-card-subtitle>
        </mat-card-header>

        <mat-card-content>
          <form [formGroup]="loginForm" (ngSubmit)="onSubmit()">
            <mat-form-field appearance="outline">
              <mat-label>Register Number</mat-label>
              <input matInput formControlName="registerNum" placeholder="e.g., 20AI001" required>
              <mat-icon matSuffix>badge</mat-icon>
              <mat-error *ngIf="loginForm.get('registerNum')?.hasError('required')">
                Register number is required
              </mat-error>
            </mat-form-field>

            <button mat-raised-button color="accent" type="submit" [disabled]="!loginForm.valid || loading" class="access-button">
              <mat-icon *ngIf="loading">refresh</mat-icon>
              {{ loading ? 'Accessing...' : 'Access Portal' }}
            </button>
          </form>
        </mat-card-content>

        <mat-card-actions>
          <div class="demo-info">
            <p><strong>Demo Register Numbers:</strong></p>
            <p>20AI001, 20AI002, 19AI001, 19AI002</p>
          </div>
        </mat-card-actions>
      </mat-card>

      <!-- Student Information Display -->
      <mat-card class="student-info-card" *ngIf="student">
        <mat-card-header>
          <mat-icon mat-card-avatar>person</mat-icon>
          <mat-card-title>{{ student.name }}</mat-card-title>
          <mat-card-subtitle>{{ student.registerNum }} - Year {{ student.year }}</mat-card-subtitle>
        </mat-card-header>

        <mat-card-content>
          <div class="info-grid">
            <div class="info-item">
              <mat-icon>phone</mat-icon>
              <div>
                <label>Mobile Number</label>
                <span>{{ student.mobileNum || 'Not provided' }}</span>
              </div>
            </div>

            <div class="info-item">
              <mat-icon>grade</mat-icon>
              <div>
                <label>CGPA</label>
                <span class="cgpa-value">{{ student.cgpa }}/10</span>
              </div>
            </div>

            <div class="info-item">
              <mat-icon>assignment_late</mat-icon>
              <div>
                <label>Arrears</label>
                <span [class]="student.noOfArrears > 0 ? 'arrears-warning' : 'arrears-good'">
                  {{ student.noOfArrears }}
                </span>
              </div>
            </div>

            <div class="info-item">
              <mat-icon>supervisor_account</mat-icon>
              <div>
                <label>Mentor</label>
                <span>{{ student.staffName || 'Not assigned' }}</span>
              </div>
            </div>
          </div>

          <div class="feedback-section" *ngIf="student.feedback">
            <h3>
              <mat-icon>feedback</mat-icon>
              Mentor Feedback
            </h3>
            <div class="feedback-content">
              {{ student.feedback }}
            </div>
          </div>
        </mat-card-content>

        <mat-card-actions>
          <button mat-raised-button (click)="logout()">
            <mat-icon>logout</mat-icon>
            Exit Portal
          </button>
        </mat-card-actions>
      </mat-card>
    </div>
  `,
  styles: [`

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
    .animated-bg {
  position: fixed;
  inset: 0;
  z-index: 0;
  // background: linear-gradient(270deg, #667eea, #22d2a0, #764ba2, #f7971e, #22d2a0, #667eea);
  // background-size: 700% 700%;
   background: url('/assets/ai5-bg.jpg') no-repeat center center fixed;
  background-size: cover ;
  animation: GradientShift 18s ease infinite;
}

@keyframes GradientShift {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

.student-portal-container {
  min-height: calc(100vh - 64px);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  z-index: 10;
  padding: 48px 12px 18px 12px;
}

.student-portal-card.glassmorphic {
  background: rgba(255,255,255,0.19);
  box-shadow: 0 12px 52px rgba(60,90,160,0.13), 0 4px 16px #22d2a055;
  border: 1.5px solid rgba(255,255,255,0.25);
  border-radius: 24px;
  max-width: 430px;
  width: 96vw;
  backdrop-filter: blur(18px) saturate(160%);
  -webkit-backdrop-filter: blur(18px) saturate(160%);
  animation: portalCardFloat 0.85s cubic-bezier(.23,1,.32,1);
  transition: box-shadow 0.28s, background 0.22s;
}

@keyframes portalCardFloat {
  from { opacity: 0; transform: translateY(60px) scale(0.99); }
  to { opacity: 1; transform: none; }
}

.student-portal-card.glassmorphic:hover {
  box-shadow: 0 18px 90px #59fcb399, 0 4px 18px #abf4f977;
  background: rgba(255,255,255,0.27);
}

.mat-form-field {
  width: 100%;
  margin-bottom: 20px;
  transition: box-shadow 0.20s;
}
.mat-form-field.mat-focused {
  box-shadow: 0 0 14px #22d2a088;
  border-color: #16c1ff;
}

/* Enhance the button effect */
.access-button {
  width: 100%;
  height: 48px;
  margin-top: 14px;
  border-radius: 14px;
  background: linear-gradient(90deg,#22d2a0 60%,#667eea 130%);
  color: #fff;
  box-shadow: 0 2px 16px #22d2a080;
  font-weight: 600;
  letter-spacing: 0.02em;
  font-size: 1.08rem;
  transition: background 0.22s, box-shadow 0.18s, transform 0.12s;
}

.access-button:hover:enabled {
  background: linear-gradient(100deg,#667eea, #22d2a0 100%);
  transform: translateY(-2px) scale(1.04);
  box-shadow: 0 10px 42px #667eea40;
}

.demo-register-box {
  background: rgba(255,255,255,0.85);
  border-radius: 12px;
  margin-top: 16px;
  padding: 10px 18px;
  box-shadow: 0 2px 10px #22d2a022;
  font-weight: 600;
  text-align: center;
  transition: box-shadow 0.19s;
}

::-webkit-input-placeholder { color: #567 !important; opacity: 1; }
::-moz-placeholder { color: #567 !important; opacity: 1; }
:-ms-input-placeholder { color: #567 !important; opacity: 1; }
::placeholder { color: #567 !important; opacity: 1; }


.student-info-card {
  background: rgba(55,80,180,0.85);       /* Stronger glass effect for clarity */
  border-radius: 28px;
  box-shadow: 0 10px 42px #13153737, 0 2px 8px #22d2a038;
  border: 2px solid rgba(255,255,255,0.18);
  max-width: 420px;
  width: 96vw;
  margin: 48px auto 28px auto;
  color: #eef6ff;
  font-family: 'Segoe UI', 'Roboto', sans-serif;
  position: relative;
  z-index: 2;
  padding: 2rem 2.5rem 2rem 2.3rem;
}

/* Header */
.student-info-card .mat-card-title { 
  font-size: 1.7rem; font-weight: 700; color: #fff; margin-bottom: 0;
}
.student-info-card .mat-card-subtitle {
  font-size: 1.08rem; color: #dbe6ff; margin-top: 4px; margin-bottom: 7px;
}

/* Info grid and row spacing */
.info-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 22px;
  margin-bottom: 16px;
}
.info-item {
  display: flex;
  align-items: flex-start;
  gap: 18px;
  font-size: 1.19rem;
  min-height: 42px;
}
.info-item mat-icon {
  font-size: 2rem !important;
  min-width: 38px;
  min-height: 38px;
  color: #70fad6;
  background: rgba(25,52,138,0.22);
  border-radius: 50%;
  box-shadow: 0 2px 8px #00ffb588;
  line-height: 38px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.info-item label {
  font-weight: 500; color: #e3f6fd; margin-right: 6px;
  display: block; font-size: 1rem; margin-bottom: 2px;
}
.info-item span, .cgpa-value {
  display: block; font-size: 1.04em; margin-top: 2px;
}
.cgpa-value { color: #fff; font-weight: 800; letter-spacing: 0.01em; }
.arrears-warning { color: #ff4343; font-weight: bold; }
.arrears-good { color: #51ffcb; font-weight: bold; }
.info-grid .info-item:not(:last-child)::after {
  content: "";
  display: block;
  width: 93%;
  height: 1.5px;
  margin: 12px 0 0 0;
  background: linear-gradient(90deg,#68dfff,#3522e0 60%,#ffd7aa);
  opacity: 0.11;
  border-radius: 2px;
}

/* Feedback section */
.feedback-section { margin-top: 22px; padding-bottom: 10px; }
.feedback-section h3 {
  font-size: 1.16rem; color: #1bf9a9; font-weight:bold; margin-bottom: 8px;
  display: flex; align-items: center; gap: 10px;
}
.feedback-section mat-icon { color: #70fad6; font-size: 2rem; }
.feedback-content {
  color: #e5fcff; font-size: 1.1em; background: #183151;
  border-radius: 10px; padding: 7px 16px; margin-top: 4px;
  word-break: break-word; box-shadow: 0 2px 8px #22d2a021;
}

/* Exit button */
.mat-card-actions {
  display: flex; justify-content: flex-end; margin-top: 18px;
}
.mat-card-actions button {
  background: #eb2e2eff !important;
  color: #1132ecff !important;
  border-radius: 14px;
  font-size: 1.13rem;
  font-weight: 600;
  box-shadow: 0 1px 10px #22d2a020;
  padding: 10px 26px 10px 16px;
  display: flex; align-items: center; gap: 8px;
  transition: background 0.18s, color 0.18s, box-shadow 0.14s;
  letter-spacing: .01em;
}
.mat-card-actions button:hover {
  background: #22d2a0 !important;
  color: #fff !important;
  box-shadow: 0 7px 28px #22d2a056;
}
.mat-card-actions mat-icon { font-size: 1.25em; margin-right: 6px; color: inherit;}




   
  `]
})
export class StudentLoginComponent {
  loginForm: FormGroup;
  loading = false;
  student: Student | null = null;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private snackBar: MatSnackBar
  ) {
    this.loginForm = this.fb.group({
      registerNum: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.loginForm.valid) {
      this.loading = true;
      const { registerNum } = this.loginForm.value;

      this.authService.studentLogin(registerNum).subscribe({
        next: (response) => {
          this.loading = false;
          this.student = response.student;
          this.snackBar.open(`Welcome, ${this.student.name}!`, 'Close', {
            duration: 3000,
            panelClass: ['success-snackbar']
          });
        },
        error: (error) => {
          this.loading = false;
          this.snackBar.open(
            error.error?.error || 'Student not found. Please check your register number.',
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

  logout(): void {
    this.student = null;
    this.loginForm.reset();
  }
}