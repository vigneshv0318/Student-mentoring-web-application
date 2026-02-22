import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { HeaderComponent } from './shared/layout/header/header.component';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet,MatCardModule,MatButtonModule,
      MatIconModule,HeaderComponent],
  template: `
    <router-outlet></router-outlet>, 
  `,
  
   styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'Student Mentoring System';
}