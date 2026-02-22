# Student Mentoring System - Frontend

## Overview
This is the Angular 17 frontend application for the Student Mentoring System designed for the Department of Artificial Intelligence and Machine Learning. The application provides a modern, responsive web interface for managing student-mentor relationships.

## Features
- **Angular 17**: Latest Angular framework with standalone components
- **Angular Material**: Professional UI components and theming
- **Responsive Design**: Mobile-first responsive design
- **Role-based Access**: Different interfaces for Staff, HOD, and Students
- **Real-time Dashboard**: Analytics and performance metrics
- **CRUD Operations**: Complete student management functionality
- **JWT Authentication**: Secure token-based authentication

## Tech Stack
- Angular 17 (Standalone Components)
- Angular Material
- TypeScript
- SCSS
- RxJS
- Angular Router
- Angular Forms (Reactive)

## Project Structure
```
src/
├── app/
│   ├── core/                    # Core services and guards
│   │   ├── guards/             # Route guards
│   │   ├── services/           # API services
│   │   └── interceptors/       # HTTP interceptors
│   ├── features/               # Feature modules
│   │   ├── auth/              # Authentication components
│   │   ├── dashboard/         # Dashboard components
│   │   ├── students/          # Student management
│   │   ├── home/              # Home page
│   │   └── profile/           # User profile
│   ├── shared/                # Shared components
│   │   └── layout/            # Layout components
│   ├── app.component.ts       # Root component
│   └── app.routes.ts          # Application routes
├── assets/                    # Static assets
└── styles.scss               # Global styles
```

## Installation

### Prerequisites
- Node.js (v18 or higher)
- Angular CLI (v17)
- npm or yarn

### Setup
1. Install Angular CLI globally:
   ```bash
   npm install -g @angular/cli@17
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start development server:
   ```bash
   ng serve
   ```

4. Open browser to `http://localhost:4200`

## Configuration

### API Configuration
Update the API URL in service files:
```typescript
// src/app/core/services/auth.service.ts
private apiUrl = 'http://localhost:5000/api';
```

### Environment Setup
The application uses environment-specific configurations. Update `src/environments/environment.ts` for development and `src/environments/environment.prod.ts` for production.

## Features

### Authentication
- Staff login with JWT tokens
- Student portal with register number access
- Route guards for protected pages
- Automatic token refresh

### Dashboard
- Role-based dashboards (Staff vs HOD)
- Performance analytics
- CGPA distribution charts
- Student statistics

### Student Management
- View assigned students
- Add new students
- Edit student information
- Delete students
- Feedback management

### Responsive Design
- Mobile-first approach
- Tablet and desktop optimized
- Material Design principles
- Educational color scheme

## Components

### Core Components
- **AuthGuard**: Route protection
- **AuthService**: Authentication management
- **StudentService**: Student CRUD operations
- **DashboardService**: Analytics and statistics

### Feature Components
- **HomeComponent**: Landing page with department info
- **StaffLoginComponent**: Staff authentication
- **StudentLoginComponent**: Student portal access
- **DashboardComponent**: Main dashboard with analytics
- **StudentListComponent**: Student management interface
- **StudentFormComponent**: Add/Edit student forms

### Shared Components
- **HeaderComponent**: Navigation header
- **Layout components**: Consistent page layouts

## Styling

### Material Design
- Angular Material components
- Custom theme with educational colors
- Consistent typography and spacing
- Professional appearance

### Color Scheme
- Primary: Blue (#2196F3) - Trust and professionalism
- Accent: Green (#4CAF50) - Growth and learning
- Warning: Orange (#FF9800) - Attention and alerts
- Background: Light grays and whites for readability

## Build and Deployment

### Development Build
```bash
ng build
```

### Production Build
```bash
ng build --configuration production
```

### Testing
```bash
ng test
```

### Linting
```bash
ng lint
```

## User Roles and Access

### Staff
- Login with email and password
- View assigned students
- Perform CRUD operations on students
- Access personal analytics dashboard

### HOD (Head of Department)
- All staff permissions
- View all students across all staff
- System-wide analytics
- Staff management capabilities

### Students
- Access with register number only
- View personal information (read-only)
- See mentor feedback
- No edit capabilities

## API Integration

### Authentication Endpoints
- `POST /api/auth/login` - Staff login
- `POST /api/auth/student-login` - Student access
- `GET /api/auth/verify` - Token verification

### Student Endpoints
- `GET /api/students/my-students` - Get assigned students
- `POST /api/students` - Create student
- `PUT /api/students/:id` - Update student
- `DELETE /api/students/:id` - Delete student

### Dashboard Endpoints
- `GET /api/dashboard/stats` - Dashboard statistics
- `GET /api/dashboard/analytics` - Performance analytics

## Security Features
- JWT token storage and management
- HTTP interceptors for automatic token inclusion
- Route guards for access control
- Input validation and sanitization
- CORS handling

## Performance Optimizations
- Lazy loading for feature modules
- OnPush change detection strategy
- Optimized bundle sizes
- Efficient HTTP caching
- Responsive images and assets

## Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Contributing
1. Follow Angular style guide
2. Use TypeScript strict mode
3. Write unit tests for components
4. Follow conventional commit messages
5. Test on multiple devices and browsers

## License
MIT License - Educational use for AI & ML Department

## Support
For technical support and questions, contact the development team.
