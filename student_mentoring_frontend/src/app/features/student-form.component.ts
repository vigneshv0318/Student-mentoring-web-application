

import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { StudentService } from '../core/services/student.service'; // Adjust this path
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button'; // If using material buttons
import { HttpClient } from '@angular/common/http';
import { MatCheckboxModule } from '@angular/material/checkbox';



@Component({
  selector: 'app-student-form',
  standalone: true,
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss'],
  imports: [CommonModule,
    ReactiveFormsModule,
    MatButtonModule, MatCheckboxModule] // If standalone, import CommonModule, ReactiveFormsModule, etc.
})
export class StudentFormComponent {
  addStudentForm: FormGroup;

  years = [ '2', '3', '4'];

  constructor(
    private fb: FormBuilder,
    private studentService: StudentService,
    private router: Router,private http: HttpClient
  ) {
    this.addStudentForm = this.fb.group({
      registerNum: ['', Validators.required],
      name: ['', Validators.required],
      year: ['', Validators.required],
      mobileNum: ['', [Validators.required, Validators.pattern('[0-9]{10}')]],
      cgpa: ['', [Validators.required, Validators.min(0), Validators.max(10)]],
       noOfArrears: ['', [Validators.required, Validators.min(0)]],
      feedback: [''],
       mark_10th: [null, [Validators.required, Validators.min(0), Validators.max(100)]],
  mark_12th: [null, [Validators.required, Validators.min(0), Validators.max(100)]],
  extracurricular_interested: [false],
  course_completion_image: [''],
  extracurricular_certificates_image: ['']
    });
  }

  onFileSelected(event: Event, type: string): void {
  const input = event.target as HTMLInputElement;
  if (!input.files || input.files.length === 0) {
    return;
  }
  const file = input.files[0];

  // Prepare FormData for upload
  const formData = new FormData();
  formData.append('file', file);

  // Call your API to upload file - adapt URL & service method as needed
  this.http.post<{ filePath: string }>(`/api/upload/${type}`, formData).subscribe(
    res => {
      if (type === 'courseCompletion') {
        this.addStudentForm.patchValue({ course_completion_image: res.filePath });
      } else if (type === 'extracurricularCertificates') {
        this.addStudentForm.patchValue({ extracurricular_certificates_image: res.filePath });
      }
    },
    error => {
      console.error('Error uploading file:', error);
    }
  );
}


  onSubmit() {


    if (this.addStudentForm.valid) {
      this.studentService.addStudent(this.addStudentForm.value).subscribe({
        next: () => this.router.navigate(['/students']),
        // error: () => alert('Failed to add student.')
        error: (err) => {
          console.error(err);
          alert('Failed to add student: ' + (err.error?.message || JSON.stringify(err.error)));
        }
      });
    }
  }
}
