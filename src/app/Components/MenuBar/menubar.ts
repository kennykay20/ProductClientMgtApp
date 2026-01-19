import { Component, OnInit } from "@angular/core";
import { AuthService } from "../../Services/authService";
import { Router, RouterLink } from "@angular/router";
import { CommonModule } from "@angular/common";

@Component({
    selector: 'app-menu-bar',
    standalone: true,
    imports: [RouterLink, CommonModule],
    templateUrl: './menubar.html',
    styleUrl: './menubar.css'
})
export class MenuBar implements OnInit {
    isAuthenticated = false;
    userEmail: string | null = null;
    showMobileMenu = false;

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