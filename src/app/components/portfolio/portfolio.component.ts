import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './portfolio.component.html',
  styleUrls: ['./portfolio.component.css']
})
export class PortfolioComponent {
  activeFilter = 'all';

  portfolioItems = [
    {
      category: 'web',
      title: 'TechGear Store',
      categoryName: 'Web Design / E-commerce',
      description: 'Modern online store with advanced features'
    },
    {
      category: 'mobile',
      title: 'FitTrack Pro',
      categoryName: 'Mobile App / Health',
      description: 'Mobile app for workout tracking'
    },
    {
      category: 'branding',
      title: 'NovaTech Branding',
      categoryName: 'Branding / Design',
      description: 'Complete branding for startup'
    },
    {
      category: 'web',
      title: 'AnalyticsPro Dashboard',
      categoryName: 'Web App / SaaS',
      description: 'Analytics dashboard for businesses'
    },
    {
      category: 'ecommerce',
      title: 'QuickBite Delivery',
      categoryName: 'E-commerce / Mobile',
      description: 'Multi-restaurant ordering system'
    },
    {
      category: 'mobile',
      title: 'WealthWise Finance',
      categoryName: 'Mobile App / Finance',
      description: 'Budget tracking and investment'
    }
  ];

  filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'web', label: 'Web Design' },
    { id: 'mobile', label: 'Mobile Apps' },
    { id: 'ecommerce', label: 'E-commerce' },
    { id: 'branding', label: 'Branding' }
  ];

  setFilter(filter: string) {
    this.activeFilter = filter;
  }

  get filteredItems() {
    if (this.activeFilter === 'all') {
      return this.portfolioItems;
    }
    return this.portfolioItems.filter(item => item.category === this.activeFilter);
  }
}
