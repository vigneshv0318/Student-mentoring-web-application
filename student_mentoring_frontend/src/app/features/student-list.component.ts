

import { Component, OnInit } from '@angular/core';
import { StudentService } from '../core/services/student.service';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common'; // For NgForOf

export interface Student {
  id: number;
  registerNum: string;
  name: string;
  mobileNum: string;
  year: number;
  cgpa: number;
  noOfArrears: number;
  mark_10th: number;
  mark_12th?: number;
  extracurricular_interested?: boolean;
  course_completion_image: string[];
  extracurricular_certificates_image?: string[];
}

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.scss'],
})
export class StudentListComponent implements OnInit {
  students: Student[] = [];
  staffname : string = '';

  constructor(
    private studentService: StudentService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.staffname = localStorage.getItem('staffname') || 'staff';
    // localStorage.setItem('staffName', data.staffName); // after login succeeds




    this.studentService.getMyStudents().subscribe({
      next: (data) => {
        // If API returns a wrapper object { students: [...] }
        if ('students' in data) {
          this.students = this.mapStudents(data.students);
        } 
        // If API returns array of students directly
        else if (Array.isArray(data)) {
          this.students = this.mapStudents(data);
        } else {
          this.students = [];
        }
      },
      error: () => {
        this.snackBar.open('Failed to load students', 'Close', { duration: 2500 });
      },
    });
  }
  

  // Map DB field names to frontend model names
  private mapStudents(dbStudents: any[]): Student[] {
    return dbStudents.map(s => ({
       id: s.id,
      registerNum: s.registerNum,
      name: s.name,
      year: s.year,
      mobileNum:s.mobileNum , 
      cgpa: s.cgpa,
      noOfArrears: s.noOfArrears,
      mark_10th: s.mark_10th,
    mark_12th: s.mark_12th,
    extracurricular_interested: s.extracurricular_interested,
  course_completion_image: s.course_completion_image,
  extracurricular_certificates_image: s.extracurricular_certificates_image,
    }));
  }

  editStudent(student: Student): void {
    this.router.navigate(['/students/edit', student.id]);
  }

   deleteStudent(student: Student): void {
    if (student.id) {
      this.studentService.deleteStudent(student.id).subscribe({
        next: () => {
          this.students = this.students.filter(s => s.id !== student.id);
          this.snackBar.open('Student deleted successfully', 'Close', { duration: 2000 });
        },
        error: () => {
          this.snackBar.open('Failed to delete student', 'Close', { duration: 2000 });
        }
      });
    } else {
      this.snackBar.open('No student ID for delete.', 'Close', { duration: 2000 });
    }
  }
}
