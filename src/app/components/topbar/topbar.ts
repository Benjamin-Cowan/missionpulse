import { CommonModule } from '@angular/common';
import { Component, HostListener } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  Router,
  RouterLink
} from '@angular/router';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink
  ],
  templateUrl: './topbar.html',
  styleUrl: './topbar.css'
})
export class TopbarComponent {
  constructor(
  private router: Router
) {}
showUserMenu = false;

toggleUserMenu(
  event: Event
): void {

  event.stopPropagation();

  this.showUserMenu =
    !this.showUserMenu;
}


closeUserMenu(): void {
  this.showUserMenu = false;
}


@HostListener('document:click')
onDocumentClick(): void {

  if (this.showUserMenu) {
    this.showUserMenu = false;
  }

}


logout(): void {

  this.closeUserMenu();

  localStorage.removeItem('currentUser');
  localStorage.removeItem('authToken');

  // Go back to login
  this.router.navigate(['/login']);

  // Replace with your authentication
  // service later.

 // this.router.navigate([
   // '/login'
 // ]);

}

}