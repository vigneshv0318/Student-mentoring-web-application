// import { Component, OnInit } from '@angular/core';
// import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
// import { ActivatedRoute, Router } from '@angular/router';
// import { StudentService } from '../core/services/student.service';
// import { MatSnackBar } from '@angular/material/snack-bar';

// @Component({
//   selector: 'app-edit-student',
//   templateUrl: './edit-student.component.html',
//   styleUrls: ['./edit-student.component.scss'],
//   standalone: true,
//   imports: [ReactiveFormsModule],
// })
// export class EditStudentComponent implements OnInit {
//   studentForm: FormGroup;
//   studentId: number;

//   constructor(
//     private fb: FormBuilder,
//     private route: ActivatedRoute,
//     private studentService: StudentService,
//     private router: Router,
//     private snackBar: MatSnackBar
//   ) {}

//   ngOnInit(): void {
//     this.studentId = Number(this.route.snapshot.paramMap.get('id'));

//     this.studentForm = this.fb.group({
//       registerNum: ['', Validators.required],
//       name: ['', Validators.required],
//       year: ['', Validators.required],
//       mobileNum: ['', [Validators.required, Validators.pattern('[0-9]{10}')]],
//       cgpa: ['', [Validators.required, Validators.min(0), Validators.max(10)]],
//       noOfArrears: ['', [Validators.required, Validators.min(0)]],
//       feedback: [''],
      
//     });

//     this.studentService.getStudent(this.studentId).subscribe({
//       next: (res) => {
//         this.studentForm.patchValue(res.student);
//       },
//       error: () => {
//         this.snackBar.open('Failed to load student', 'Close', { duration: 2000 });
//         this.router.navigate(['/students']);
//       }
//     });
//   }

//   updateStudent(): void {
//     if (this.studentForm.valid) {
//       this.studentService.updateStudent(this.studentId, this.studentForm.value).subscribe({
//         next: () => {
//           this.snackBar.open('Student updated successfully', 'Close', { duration: 2000 });
//           this.router.navigate(['/students']);
//         },
//         error: () => this.snackBar.open('Failed to update student', 'Close', { duration: 2000 })
//       });
//     }
//   }

//   cancel(): void {
//     this.router.navigate(['/students']);
//   }
// }

import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { StudentService } from '../core/services/student.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-edit-student',
  templateUrl: './edit-student.component.html',
  styleUrls: ['./edit-student.component.scss'],
  standalone: true,
  imports: [ReactiveFormsModule],
})
export class EditStudentComponent implements OnInit {
  courseCompletionFiles: File[] = [];
  extracurricularFiles: File[] = [];
  studentForm: FormGroup;
  studentId: number;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private studentService: StudentService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.studentId = Number(this.route.snapshot.paramMap.get('id'));

    // Initialize form with new fields and validations
    this.studentForm = this.fb.group({
      registerNum: ['', Validators.required],
      name: ['', Validators.required],
      year: ['', Validators.required],
      mobileNum: ['', [Validators.required, Validators.pattern('[0-9]{10}')]],
      cgpa: ['', [Validators.required, Validators.min(0), Validators.max(10)]],
      noOfArrears: ['', [Validators.required, Validators.min(0)]],
       mark_10th: [null, [Validators.required, Validators.min(0), Validators.max(100)]],
  mark_12th: [null, [Validators.required, Validators.min(0), Validators.max(100)]],
  extracurricular_interested: ['Yes', Validators.required],
  // course_completion_image: [''],
  // extracurricular_certificates_image: [''],
  course_completion_image: [[], Validators.required], // for multiple files, use an array
extracurricular_certificates_image: [[], Validators.required], // for multiple files, use an array

      feedback: ['']
    });

    this.studentService.getStudent(this.studentId).subscribe({
      next: (res) => {
        this.studentForm.patchValue(res.student);
      },
      error: () => {
        this.snackBar.open('Failed to load student', 'Close', { duration: 2000 });
        this.router.navigate(['/students']);
      }
    });
  }

  // Method for course completion file selection
  onCourseCompletionFilesSelected(event: any): void {
    this.courseCompletionFiles = Array.from(event.target.files);
    this.studentForm.patchValue({
      course_completion_image: this.courseCompletionFiles
    });
  }

  // Method for extracurricular file selection
  onExtracurricularFilesSelected(event: any): void {
    this.extracurricularFiles = Array.from(event.target.files);
    this.studentForm.patchValue({
      extracurricular_certificates_image: this.extracurricularFiles
    });
  }

// updateStudent(): void {
//   if (this.studentForm.valid) {
//     this.studentService.uploadFiles(this.courseCompletionFiles).subscribe({
//       next: (courseCompletionPaths) => {
//         this.studentService.uploadFiles(this.extracurricularFiles).subscribe({
//           next: (extracurricularPaths) => {
//             const updatedStudent = {
//               ...this.studentForm.value,
//               course_completion_image: courseCompletionPaths,
//               extracurricular_certificates_image: extracurricularPaths,
//             };
//             this.studentService.updateStudent(this.studentId, updatedStudent).subscribe({
//               next: () => {
//                 this.snackBar.open('Student updated successfully', 'Close', { duration: 2000 });
//                 this.router.navigate(['/students']);
//               },
//               error: () => this.snackBar.open('Failed to update student', 'Close', { duration: 2000 }),
//             });
//           },
//           error: () => this.snackBar.open('Failed to upload Extracurricular Certificates', 'Close', { duration: 2000 }),
//         });
//       },
//       error: () => this.snackBar.open('Failed to upload Course Completion Certificates', 'Close', { duration: 2000 }),
//     });
//   }
// }
updateStudent(): void {
    if (this.studentForm.valid) {
      this.studentService.updateStudent(this.studentId, this.studentForm.value).subscribe({
        next: () => {
     this.snackBar.open('Student updated successfully', 'Close', { duration: 2000 });
          this.router.navigate(['/students']);
        },
        error: () => this.snackBar.open('Failed to update student', 'Close', { duration: 2000 })
      });
    }
  }


  cancel(): void {
    this.router.navigate(['/students']);
  }
}

