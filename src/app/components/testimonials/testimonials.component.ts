import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './testimonials.component.html',
  styleUrls: ['./testimonials.component.css']
})
export class TestimonialsComponent {
  currentSlide = 0;

  testimonials = [
    {
      text: '"Working with this team was an absolute pleasure. They delivered our project ahead of schedule and exceeded all our expectations. The quality of work is exceptional!"',
      name: 'Sarah Johnson',
      role: 'CEO, TechInnovate Inc.',
      avatar: 'assets/images/client-1.jpg'
    },
    {
      text: '"The e-commerce platform they built for us increased our sales by 300% in the first quarter. Their attention to detail and customer-focused approach is remarkable."',
      name: 'Michael Chen',
      role: 'Founder, StyleHub',
      avatar: 'assets/images/client-2.jpg'
    },
    {
      text: '"As a startup, we needed a partner who could understand our vision and bring it to life. They did exactly that and more. Highly recommended!"',
      name: 'Emma Rodriguez',
      role: 'Co-founder, GreenSolutions',
      avatar: 'assets/images/client-3.jpg'
    }
  ];

  clientLogos = [
    'assets/images/client-logo-1.png',
    'assets/images/client-logo-2.png',
    'assets/images/client-logo-3.png',
    'assets/images/client-logo-4.png',
    'assets/images/client-logo-5.png'
  ];

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.testimonials.length;
  }

  prevSlide() {
    this.currentSlide = (this.currentSlide - 1 + this.testimonials.length) % this.testimonials.length;
  }

  goToSlide(index: number) {
    this.currentSlide = index;
  }
}
