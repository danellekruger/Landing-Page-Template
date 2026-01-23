import { Component, AfterViewInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.css']
})
export class HeroComponent implements AfterViewInit {
  stats = [
    { count: 150, label: 'Projects Completed', current: 0 },
    { count: 50, label: 'Happy Clients', current: 0 },
    { count: 5, label: 'Years Experience', current: 0 }
  ];

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngAfterViewInit() {
    // Only run animations on browser (not during SSR)
    if (isPlatformBrowser(this.platformId)) {
      setTimeout(() => {
        this.animateCounters();
      }, 500); // Small delay to ensure DOM is ready
    }
  }

  animateCounters() {
    this.stats.forEach((stat, index) => {
      this.animateCounter(stat, index);
    });
  }

  animateCounter(stat: any, index: number) {
    const target = stat.count;
    const increment = target / 100;
    let current = 0;

    const updateCounter = () => {
      if (current < target) {
        current += increment;
        stat.current = Math.ceil(current);
        setTimeout(updateCounter, 20);
      } else {
        stat.current = target;
      }
    };

    updateCounter();
  }
}
