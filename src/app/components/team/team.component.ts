import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-team',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './team.component.html',
  styleUrls: ['./team.component.css']
})
export class TeamComponent {
  teamMembers = [
    {
      name: 'Alex Johnson',
      role: 'Lead Developer',
      description: 'Full-stack developer with 8+ years of experience in web technologies.',
      social: ['linkedin-in', 'twitter', 'github']
    },
    {
      name: 'Sarah Miller',
      role: 'UI/UX Designer',
      description: 'Creative designer specializing in user-centered design and branding.',
      social: ['linkedin-in', 'twitter', 'dribbble']
    },
    {
      name: 'Michael Chen',
      role: 'Project Manager',
      description: 'Experienced PM ensuring projects are delivered on time and within budget.',
      social: ['linkedin-in', 'twitter', 'github']
    },
    {
      name: 'Emma Davis',
      role: 'Digital Marketer',
      description: 'Marketing expert focused on driving growth through digital strategies.',
      social: ['linkedin-in', 'twitter', 'behance']
    }
  ];
}
