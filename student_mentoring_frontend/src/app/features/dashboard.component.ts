// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-dashboard',
//   standalone: true,
//   template: `<h2>Dashboard works!</h2>`
// })
// export class DashboardComponent {}

import { Component, OnInit } from '@angular/core';
import { StudentService } from '../core/services/student.service';
import { Student } from '../features/student-list.component';  // adjust path accordingly
import { CommonModule } from '@angular/common'; // <-- Import here


@Component({
  selector: 'app-dashboard',
  standalone: true,
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
  imports: [CommonModule],
})
export class DashboardComponent implements OnInit {
  studentCount = 0;
  avgCGPA = 0;
  studentsWithArrears = 0;
  recentActivities: string[] = [];

  staffName = '';

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.staffName = localStorage.getItem('staffName') || 'Staff';

    this.studentService.getMyStudents().subscribe({
      next: (res) => {
        const students = Array.isArray(res) ? res : res.students;
        this.studentCount = students.length;
        
        this.avgCGPA = students.length > 0 
  ? students
      .map(s => s.cgpa || 0)       // create number array of cgpa
      .reduce((sum, val) => sum + val, 0)  // sum cgpa numbers
      / students.length
  : 0;
this.avgCGPA = Number(this.avgCGPA.toFixed(2));


        this.avgCGPA = Number(this.avgCGPA.toFixed(2));
        this.studentsWithArrears = students.filter(s => s.noOfArrears > 0).length;

        // Build recent activities
        this.recentActivities = [
          `You have ${this.studentCount} students assigned`,
          `Average CGPA of your students: ${this.avgCGPA}`,
          `${this.studentsWithArrears} students have arrears`,
          `Recent feedback updates completed`
        ];
        console.log(this.recentActivities);
      },
      error: (err) => {
      console.log('Failed to load students', err);
      this.recentActivities = ['Unable to load student activities.'];
    }
    });
  }
}
