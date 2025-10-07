import { Component } from '@angular/core';

@Component({
  selector: 'app-helps',
  templateUrl: './helps.component.html',
  styleUrls: ['./helps.component.css']
})
export class HelpsComponent {
  phoneNumber = '9849379195'; // Target phone number
  countryCode = '+91'; // Country code for India

  sendWhatsAppMessage(): void {
    const message = 'Hello, I need assistance.'; // Default message
    const whatsappURL = `https://wa.me/${this.countryCode}${this.phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank');
  }

  makeCall(): void {
    const telURL = `tel:${this.countryCode}${this.phoneNumber}`;
    window.location.href = telURL;
  }
}
