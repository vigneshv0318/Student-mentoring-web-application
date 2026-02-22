import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

// Update the path below to the correct location of AuthService
import { AuthService } from '../../../core/services/auth.service';
import { HeaderComponent } from '../../../shared/layout/header/header.component';




import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { Router } from '@angular/router';
import {
  MatCardModule
} from '@angular/material/card';
import {
  MatFormFieldModule
} from '@angular/material/form-field';
import {
  MatInputModule
} from '@angular/material/input';
import {
  MatButtonModule
} from '@angular/material/button';
import {
  MatIconModule
} from '@angular/material/icon';
import {
  MatCheckboxModule
} from '@angular/material/checkbox';
import {
  MatSnackBar,
  MatSnackBarModule
} from '@angular/material/snack-bar';


@Component({
  selector: 'app-staff-register',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatCheckboxModule,
    MatSnackBarModule,
    HeaderComponent
    
   
  ],
  templateUrl: './staff-register.component.html',
  styleUrls: ['./staff-register.component.scss'],
})
export class StaffRegisterComponent {
  registerForm: FormGroup;
  hidePassword = true;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.registerForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      year_assigned: [
        null,
        [Validators.required, Validators.min(1), Validators.max(5)],
      ],
      is_hod: [false],
    });
  }

  onSubmit(): void {
    if (this.registerForm.valid) {
      this.loading = true;
      this.authService.register(this.registerForm.value).subscribe({
        next: (res: any) => {
          this.loading = false;
          this.snackBar.open(res.message || 'Registration successful', 'Close', {
            duration: 3000,
            panelClass: ['success-snackbar'],
          });
          this.router.navigate(['/staff-login']);
        },
        error: (err) => {
          this.loading = false;
          this.snackBar.open(
            err.error?.error || 'Registration failed. Please try again.',
            'Close',
            { duration: 5000, panelClass: ['error-snackbar'] }
          );
        },
      });
    }
  }
}
