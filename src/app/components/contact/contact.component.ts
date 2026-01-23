import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  formData = {
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    subscribeNewsletter: false
  };

  isSubmitting = false;
  submitMessage = '';
  submitSuccess = false;

  contactInfo = [
    {
      icon: 'fas fa-map-marker-alt',
      title: 'Our Office',
      details: ['123 Business Street', 'Digital City, DC 10001']
    },
    {
      icon: 'fas fa-phone',
      title: 'Phone Number',
      details: ['+1 (234) 567-8900', '+1 (234) 567-8901']
    },
    {
      icon: 'fas fa-envelope',
      title: 'Email Address',
      details: ['hello@company.com', 'support@company.com']
    },
    {
      icon: 'fas fa-clock',
      title: 'Working Hours',
      details: ['Monday - Friday: 9:00 AM - 6:00 PM', 'Saturday: 10:00 AM - 4:00 PM']
    }
  ];

  onSubmit() {
    this.isSubmitting = true;
    this.submitMessage = '';

    // Simulate API call
    setTimeout(() => {
      console.log('Form submitted:', this.formData);

      this.submitSuccess = true;
      this.submitMessage = 'Thank you for your message! We will get back to you within 24 hours.';

      // Reset form after successful submission
      setTimeout(() => {
        this.formData = {
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: '',
          subscribeNewsletter: false
        };
        this.isSubmitting = false;
      }, 2000);
    }, 1500);
  }
}
