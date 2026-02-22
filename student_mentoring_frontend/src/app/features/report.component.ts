import { Component, OnInit } from '@angular/core';
import { StudentService } from '../core/services/student.service';
import { CommonModule } from '@angular/common';
// import { Router } from '@angular/router';

@Component({
  selector: 'app-report',
  templateUrl: './report.component.html',
  styleUrls: ['./report.component.scss'],
  standalone: true,
  imports: [CommonModule],
})
export class ReportComponent implements OnInit {
  excellentCount = 0;
  goodCount = 0;
  needsImprovementCount = 0;
  totalArrears = 0;
  noArrearsCount = 0;

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.studentService.getMyStudents().subscribe({
      next: (res) => {
        // Adjust if your API response has a different structure
        const students = Array.isArray(res) ? res : res.students;
        this.calculateReport(students);
      }
    });
  }

  calculateReport(students: any[]): void {
    this.excellentCount = students.filter(s => s.cgpa >= 8.5).length;
    this.goodCount = students.filter(s => s.cgpa >= 7.0 && s.cgpa < 8.5).length;
    this.needsImprovementCount = students.filter(s => s.cgpa < 7.0).length;
    this.totalArrears = students.reduce((sum, s) => sum + (s.noOfArrears || 0), 0);
    this.noArrearsCount = students.filter(s => (s.noOfArrears || 0) === 0).length;
  }
}
