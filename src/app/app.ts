import { CommonModule } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { AuthService } from './Services/authService';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  isAuthenticated = false;
  userEmail: string | null = null;
  showMobileMenu = false;
  protected readonly title = signal('Product Management');

  constructor(
    public authService: AuthService,
    private router: Router
  ){}

  ngOnInit(): void {
      // subscribe to authentication state changes
      this.authService.isAuthenticated$.subscribe(isAuth => {
        this.isAuthenticated = isAuth;
        if (isAuth) {
          this.userEmail = this.authService.getUserEmail();
        } else {
          this.userEmail = null;
        }
      })
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
    this.showMobileMenu = false;
  }

  toggleMobileMenu(): void {
    this.showMobileMenu = !this.showMobileMenu;
  }

  closeMenu(): void {
    this.showMobileMenu = false;
  }
}
