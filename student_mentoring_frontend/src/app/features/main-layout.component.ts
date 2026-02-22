import { Component } from '@angular/core';
import { RouterOutlet, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
// import { Router } from '@angular/router';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  templateUrl: './main-layout.component.html',
  styleUrls: ['./main-layout.component.scss'],
  imports: [RouterOutlet, CommonModule, RouterModule],
})
export class MainLayoutComponent {
  staffName: string;

  constructor() {
    this.staffName = localStorage.getItem('staffName') || 'staff';
  }
}
