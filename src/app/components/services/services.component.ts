import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.css']
})
export class ServicesComponent {
  services = [
    {
      icon: 'fas fa-paint-brush',
      title: 'UI/UX Design',
      description: 'Create intuitive and beautiful user interfaces that provide exceptional user experiences.',
      features: ['User Research & Analysis', 'Wireframing & Prototyping', 'Visual Design', 'Usability Testing']
    },
    {
      icon: 'fas fa-code',
      title: 'Web Development',
      description: 'Build fast, responsive, and scalable websites using the latest technologies.',
      features: ['Frontend Development', 'Backend Development', 'E-commerce Solutions', 'API Integration']
    },
    {
      icon: 'fas fa-mobile-alt',
      title: 'Mobile Apps',
      description: 'Develop native and cross-platform mobile applications for iOS and Android.',
      features: ['iOS & Android Development', 'React Native Apps', 'App Store Optimization', 'Push Notifications']
    },
    {
      icon: 'fas fa-chart-line',
      title: 'Digital Marketing',
      description: 'Increase your online presence and reach more customers with strategic marketing.',
      features: ['SEO Optimization', 'Social Media Marketing', 'Content Strategy', 'Analytics & Reporting']
    },
    {
      icon: 'fas fa-shopping-cart',
      title: 'E-commerce',
      description: 'Create powerful online stores that convert visitors into customers.',
      features: ['Shopify & WooCommerce', 'Payment Gateway Integration', 'Inventory Management', 'Order Processing']
    },
    {
      icon: 'fas fa-cloud',
      title: 'Cloud Solutions',
      description: 'Migrate and optimize your infrastructure with reliable cloud services.',
      features: ['AWS & Azure Services', 'Server Configuration', 'Database Management', 'Security & Backup']
    }
  ];
}
