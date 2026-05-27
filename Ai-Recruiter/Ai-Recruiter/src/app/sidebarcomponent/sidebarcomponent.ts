import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

export interface MenuItem {
  name: string;
  route: string;
  icon: string; // SVG path id
}

@Component({
  selector: 'app-sidebarcomponent',
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebarcomponent.html',
  styleUrl: './sidebarcomponent.css',
})
export class Sidebarcomponent {
  menu: MenuItem[] = [
    { name: 'Dashboard',      icon: 'dashboard',   route: '/' },
    { name: 'Upload Resume',  icon: 'upload',      route: '/upload' },
    { name: 'Job Description',icon: 'document',    route: '/job' },
    { name: 'JD Details',     icon: 'briefcase',   route: '/jd-details' },
    { name: 'InterviewFeedback',icon: 'target',      route: '/interview' },
    { name: 'Offer Letter',   icon: 'shield',      route: '/offer-letter' },
    { name: 'Ranking',        icon: 'trophy',      route: '/rank' },
    { name: 'Feedback Dashboard',       icon: 'calendar',    route: '/Feedbackdashboard' },
    { name: 'Email',          icon: 'mail',        route: '/email' },
    { name: 'Analytics',      icon: 'chart',       route: '/Analytics' },
    {name: 'Test',           icon: 'test-tube',   route: '/test' },
    { name:"Employee Dashboard", icon:"employee",     route:'/employee-dashboard' },
    
  ];
}