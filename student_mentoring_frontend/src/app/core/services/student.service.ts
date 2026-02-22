// import { Injectable } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { Observable } from 'rxjs';

// export interface Student {
//   id?: number;
//   registerNum: string;
//   name: string;
//   year: number;
//   mobileNum?: string;
//   cgpa: number;
//   noOfArrears: number;
//   feedback?: string;
//   staffId?: number;
//   staffName?: string;
// }

// @Injectable({
//   providedIn: 'root'
// })
// export class StudentService {
//   private apiUrl = 'http://localhost:5000/students';

//   constructor(private http: HttpClient) {}

// getMyStudents(): Observable<{ students: Student[] }> {
//   return this.http.get<{ students: Student[] }>(`${this.apiUrl}/my-students`);
// }

//   getStudent(id: number): Observable<{ student: Student }> {
//     return this.http.get<{ student: Student }>(`${this.apiUrl}/${id}`);
//   }

//   createStudent(student: Omit<Student, 'id' | 'staffId' | 'staffName'>): Observable<any> {
//     return this.http.post(`${this.apiUrl}`, student);
//   }

//   updateStudent(id: number, student: Partial<Student>): Observable<any> {
//     return this.http.put(`${this.apiUrl}/${id}`, student);
//   }

//   deleteStudent(id: string): Observable<any> {
//     return this.http.delete(`${this.apiUrl}/${id}`);
//   }
//   addStudent(student: any) {
//   return this.http.post('/api/students', student);
// }

// }
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Student {
  id?: number;
  registerNum: string;
  name: string;
  year: number;
  mobileNum?: string;
  cgpa: number;
  noOfArrears: number;
  feedback?: string;
  staffId?: number;
  staffName?: string;
}

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  // MUST include /api/
  private apiUrl = 'http://localhost:5000/api/students';

  constructor(private http: HttpClient) {}

  // Helper to get headers with token
  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('jwtToken'); // Use the correct key as in AuthService!
    return new HttpHeaders({
      'Authorization': `Bearer ${token || ''}`
    });
  }

  getMyStudents(): Observable<{ students: Student[] }> {
    return this.http.get<{ students: Student[] }>(`${this.apiUrl}/my-students`, {
      headers: this.getAuthHeaders()
    });
  }

  getStudent(id: number | string): Observable<{ student: Student }> {
    return this.http.get<{ student: Student }>(`${this.apiUrl}/${id}`, {
      headers: this.getAuthHeaders()
    });
  }

  createStudent(student: Omit<Student, 'id' | 'staffId' | 'staffName'>): Observable<any> {
    return this.http.post(`${this.apiUrl}`, student, {
      headers: this.getAuthHeaders()
    });
  }

  updateStudent(id: number | string, student: Partial<Student>): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, student, {
      headers: this.getAuthHeaders()
    });
  }

  uploadFiles(files: File[]): Observable<string[]> {
    const formData = new FormData();
    files.forEach(file => {
      formData.append('files', file, file.name);
    });
    return this.http.post<string[]>(`${this.apiUrl}/upload`, formData);
  }

  deleteStudent(id: number | string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`, {
      headers: this.getAuthHeaders()
    });
  }

  addStudent(student: any): Observable<any> {
    return this.http.post(`${this.apiUrl}`, student, {
      headers: this.getAuthHeaders()
    });
  }
}
