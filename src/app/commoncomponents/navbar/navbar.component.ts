import { Component, HostListener } from '@angular/core';
import { Router } from '@angular/router';
declare var bootstrap: any;

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  isScrolled = false;

  @HostListener('window:scroll', [])
  onWindowScroll(): void {
    this.isScrolled = window.scrollY > 50;
  }
  constructor(private router: Router) {}

  // Method to close the offcanvas menu when a navigation link is clicked
  closeOffcanvas(): void {
    const offcanvasMenu = document.getElementById('offcanvasNavbar');
    if (offcanvasMenu) {
      const offcanvasInstance = bootstrap.Offcanvas.getInstance(offcanvasMenu);
      if (offcanvasInstance) {
        offcanvasInstance.hide();
      }
    }
  }

  // Optional: Listen to route changes and close the offcanvas menu if a route change occurs
  ngOnInit(): void {
    this.router.events.subscribe(() => {
      this.closeOffcanvas(); // Close the offcanvas when the route changes
    });
  }
}
