import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface DashboardStats {
  totalStudents?: number;
  totalStaff?: number;
  secondYearStudents?: number;
  thirdYearStudents?: number;
  averageCGPA: string;
  studentsWithArrears: number;
  myStudents?: number;
  yearAssigned?: number;
  role: string;
}

export interface Analytics {
  cgpaDistribution: { grade_category: string; count: number }[];
  arrearsAnalysis: { arrears_category: string; count: number }[];
  yearDistribution: { year: number; count: number }[];
}

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private apiUrl = 'http://localhost:5000/api/dashboard';

  constructor(private http: HttpClient) {}

  getStats(): Observable<{ stats: DashboardStats }> {
    return this.http.get<{ stats: DashboardStats }>(`${this.apiUrl}/stats`);
  }

  getAnalytics(): Observable<{ analytics: Analytics }> {
    return this.http.get<{ analytics: Analytics }>(`${this.apiUrl}/analytics`);
  }
}