// // import { Injectable } from '@angular/core';
// // import { HttpClient } from '@angular/common/http';
// // import { BehaviorSubject, Observable } from 'rxjs';
// // import { tap } from 'rxjs/operators';
// // import { Router } from '@angular/router';

// // export interface User {
// //   id: number;
// //   name: string;
// //   email: string;
// //   isHOD: boolean;
// //   yearAssigned: number;
// // }

// // export interface AuthResponse {
// //   token: string;
// //   user: User;
// // }

// // @Injectable({
// //   providedIn: 'root'
// // })
// // export class AuthService {
// //   private apiUrl = 'http://localhost:5000/api';
// //   private currentUserSubject = new BehaviorSubject<User | null>(null);
// //   public currentUser$ = this.currentUserSubject.asObservable();

// //   constructor(private http: HttpClient, private router: Router) {
// //     this.loadUserFromStorage();
// //   }

// //   login(email: string, password: string): Observable<AuthResponse> {
// //     return this.http.post<AuthResponse>(`${this.apiUrl}/auth/login`, { email, password })
// //       .pipe(
// //         tap(response => {
// //           localStorage.setItem('token', response.token);
// //           localStorage.setItem('user', JSON.stringify(response.user));
// //           this.currentUserSubject.next(response.user);
// //         })
// //       );
// //   }

// //   studentLogin(registerNum: string): Observable<any> {
// //     return this.http.post<any>(`${this.apiUrl}/auth/student-login`, { registerNum });
// //   }

// //   logout(): void {
// //     localStorage.removeItem('token');
// //     localStorage.removeItem('user');
// //     this.currentUserSubject.next(null);
// //     this.router.navigate(['/home']);
// //   }

// //   isAuthenticated(): boolean {
// //     const token = localStorage.getItem('token');
// //     return !!token && !this.isTokenExpired(token);
// //   }

// //   getCurrentUser(): User | null {
// //     return this.currentUserSubject.value;
// //   }

// //   getToken(): string | null {
// //     return localStorage.getItem('token');
// //   }

// //   private loadUserFromStorage(): void {
// //     const user = localStorage.getItem('user');
// //     if (user && this.isAuthenticated()) {
// //       this.currentUserSubject.next(JSON.parse(user));
// //     }
// //   }

// //   private isTokenExpired(token: string): boolean {
// //     try {
// //       const payload = JSON.parse(atob(token.split('.')[1]));
// //       return payload.exp < Date.now() / 1000;
// //     } catch {
// //       return true;
// //     }
// //   }
// // }


// import { Injectable } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { BehaviorSubject, Observable } from 'rxjs';
// import { tap } from 'rxjs/operators';
// import { Router } from '@angular/router';

// export interface User {
//   staffId: number;
//   name: string;
//   email: string;
//   is_hod: boolean;
//   year_assigned: number;
// }

// export interface AuthResponse {
//   token: string;
//   user?: User; // in some cases user comes separately, sometimes decoded from token
// }

// @Injectable({
//   providedIn: 'root'
// })
// export class AuthService {
//   private apiUrl = 'http://localhost:5000/api';
//   private tokenKey = 'token';
//   private userKey = 'user';
//   private currentUserSubject = new BehaviorSubject<User | null>(null);
//   public currentUser$ = this.currentUserSubject.asObservable();

//   constructor(private http: HttpClient, private router: Router) {
//     this.loadUserFromStorage();
//   }

//   // Login for staff
//   login(email: string, password: string): Observable<AuthResponse> {
//     return this.http.post<AuthResponse>(`${this.apiUrl}/auth/staff-login`, { email, password }).pipe(
//       tap(response => {
//         if (response.token) {
//           localStorage.setItem(this.tokenKey, response.token);
//         }
//         // If response.user is provided by backend, use it. Otherwise, decode from token.
//         const user = response.user || this.decodeUserFromToken(response.token);
//         if (user) {
//           localStorage.setItem(this.userKey, JSON.stringify(user));
//           this.currentUserSubject.next(user);
//         }
//       })
//     );
//   }

//   // Registration for staff
//   register(payload: any): Observable<AuthResponse> {
//     return this.http.post<AuthResponse>(`${this.apiUrl}/auth/staff-register`, payload);
//   }

//   // Student login (if needed)
//   studentLogin(registerNum: string): Observable<any> {
//     return this.http.post<any>(`${this.apiUrl}/auth/student-login`, { registerNum });
//   }

//   logout(): void {
//     localStorage.removeItem(this.tokenKey);
//     localStorage.removeItem(this.userKey);
//     this.currentUserSubject.next(null);
//     this.router.navigate(['/home']);
//   }

//   isAuthenticated(): boolean {
//     const token = localStorage.getItem(this.tokenKey);
//     return !!token && !this.isTokenExpired(token);
//   }

//   getCurrentUser(): User | null {
//     return this.currentUserSubject.value;
//   }

//   getToken(): string | null {
//     return localStorage.getItem(this.tokenKey);
//   }

//   private loadUserFromStorage(): void {
//     const user = localStorage.getItem(this.userKey);
//     const token = localStorage.getItem(this.tokenKey);
//     if (user && token && !this.isTokenExpired(token)) {
//       this.currentUserSubject.next(JSON.parse(user));
//     }
//   }

//   private isTokenExpired(token: string): boolean {
//     try {
//       const payload = JSON.parse(atob(token.split('.')[1]));
//       return payload.exp < Date.now() / 1000;
//     } catch {
//       return true;
//     }
//   }

//   // Optional: Decode user from JWT payload if API doesn't return user object separately
//   private decodeUserFromToken(token: string): User | null {
//     try {
//       const payload = JSON.parse(atob(token.split('.')[1]));
//       // Map payload fields as per your JWT
//       return {
//         staffId: payload.staffId,
//         name: payload.name || '',
//         email: payload.email,
//         is_hod: payload.isHod || false,
//         year_assigned: payload.year_assigned || null,
//       };
//     } catch {
//       return null;
//     }
//   }
// }

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { Router } from '@angular/router';

export interface User {
  staffId: number;
  name: string;
  email: string;
  is_hod: boolean;
  year_assigned: number;
}

export interface AuthResponse {
  token: string;
  user?: User;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:5000/api'; // ✅ fixed (removed /api)
  private tokenKey = 'token';              // ✅ consistent with interceptor & services
  private userKey = 'user';
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient, private router: Router) {
    this.loadUserFromStorage();
  }

  // Staff login
  login(email: string, password: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/auth/staff-login`, { email, password }).pipe(
      tap(response => {
        if (response.token) {
          localStorage.setItem(this.tokenKey, response.token);
        }
        const user = response.user || this.decodeUserFromToken(response.token);
        if (user) {
          localStorage.setItem(this.userKey, JSON.stringify(user));
          this.currentUserSubject.next(user);
        }
      })
    );
  }

  // Staff registration
  register(payload: any): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/auth/staff-register`, payload);
  }

  // Student login (if applicable)
  studentLogin(registerNum: string): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/auth/student-login`, { registerNum });
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.userKey);
    this.currentUserSubject.next(null);
    this.router.navigate(['/home']);
  }

  isAuthenticated(): boolean {
    const token = this.getToken();
    return !!token && !this.isTokenExpired(token);
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  private loadUserFromStorage(): void {
    const user = localStorage.getItem(this.userKey);
    const token = this.getToken();
    if (user && token && !this.isTokenExpired(token)) {
      this.currentUserSubject.next(JSON.parse(user));
    }
  }

  private isTokenExpired(token: string): boolean {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.exp < Date.now() / 1000;
    } catch {
      return true;
    }
  }

  private decodeUserFromToken(token: string): User | null {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return {
        staffId: payload.staffId,
        name: payload.name || '',
        email: payload.email,
        is_hod: payload.isHod || false,
        year_assigned: payload.year_assigned || null,
      };
    } catch {
      return null;
    }
  }
}
