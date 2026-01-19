import { CommonModule } from "@angular/common";
import { Component, inject, OnInit } from "@angular/core";
import { Router, RouterLink } from "@angular/router";
import { AuthService } from "../../Services/authService";
import { RoleDashboard } from "./Roles/role-dashboard";
import { ProductDashBoard } from "./Products/product-dashboard";


@Component({
    selector: 'app-dashboard',
    standalone: true,
    imports: [CommonModule, RouterLink, RoleDashboard, ProductDashBoard],
    templateUrl: './dashboard.html',
    styleUrl: './dashboard.css'
})

export class Dashboard implements OnInit {
    private authService = inject(AuthService);
    private router = inject(Router);
    
    userEmail: string | null = null;

    ngOnInit(): void {
        this.userEmail = this.authService.getUserEmail();
    }

    logout(): void {
        this.router.navigate(['/login']);
    }

    navigateTo(route: string): void {
        this.router.navigate([route]);
    }
}