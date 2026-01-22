import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
  companyName = 'Elevate';
  companyTagline = 'Elevating Digital Experiences';

  // Quick links
  quickLinks = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Portfolio', path: '/portfolio' },
    { label: 'Contact', path: '/contact' }
  ];

  // Services
  services = [
    { label: 'Web Development', path: '/services#web' },
    { label: 'UI/UX Design', path: '/services#design' },
    { label: 'Mobile Apps', path: '/services#mobile' },
    { label: 'Brand Strategy', path: '/services#branding' },
    { label: 'Digital Marketing', path: '/services#marketing' }
  ];

  // Social links with emoji icons
  socialLinks = [
    { icon: 'twitter', label: 'Twitter', url: 'https://twitter.com' },
    { icon: 'linkedin', label: 'LinkedIn', url: 'https://linkedin.com' },
    { icon: 'github', label: 'GitHub', url: 'https://github.com' },
    { icon: 'instagram', label: 'Instagram', url: 'https://instagram.com' }
  ];

  // Get emoji icon for social media
  getSocialIcon(platform: string): string {
    const icons: {[key: string]: string} = {
      'twitter': '𝕏',
      'linkedin': 'in',
      'github': '⌗',
      'instagram': '📸'
    };
    return icons[platform] || '●';
  }

  // Newsletter subscription handler
  subscribe(event: Event) {
    event.preventDefault();
    const emailInput = (event.target as HTMLFormElement).querySelector('input[type="email"]') as HTMLInputElement;
    const email = emailInput.value;

    if (email) {
      // Here you would typically send to your backend
      console.log('Subscribed email:', email);
      alert('Thank you for subscribing!');
      emailInput.value = '';
    }
  }
}
