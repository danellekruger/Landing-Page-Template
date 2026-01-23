import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent {
  features = [
    {
      icon: 'fas fa-lightbulb',
      title: 'Innovative Solutions',
      description: 'We stay ahead of trends to deliver cutting-edge digital experiences.'
    },
    {
      icon: 'fas fa-users',
      title: 'Client-Centric Approach',
      description: 'Your success is our priority. We work closely with you every step of the way.'
    },
    {
      icon: 'fas fa-rocket',
      title: 'Fast Delivery',
      description: 'Efficient processes ensure timely delivery without compromising quality.'
    }
  ];

  stats = [
    { icon: 'fas fa-project-diagram', value: '150+', label: 'Projects Completed' },
    { icon: 'fas fa-smile', value: '98%', label: 'Client Satisfaction' },
    { icon: 'fas fa-clock', value: '24/7', label: 'Support Available' },
    { icon: 'fas fa-award', value: '15+', label: 'Awards Won' }
  ];
}
