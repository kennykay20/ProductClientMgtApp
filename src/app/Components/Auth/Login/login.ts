import { Component, inject, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { email } from "@angular/forms/signals";
import { ActivatedRoute, Router, RouterLink, RouterOutlet } from "@angular/router";
import { AuthService } from "../../../Services/authService";
import { CommonModule } from "@angular/common";


@Component({
    selector: 'app-login',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, RouterLink],
    templateUrl: './login.html',
    styleUrl: './login.css'
})

export class Login implements OnInit {

    private fb = inject(FormBuilder);
    private authService = inject(AuthService);
    private router = inject(Router);
    private route = inject(ActivatedRoute);

    loginForm!: FormGroup;
    errorMessage = "";
    loading = false;
    returnUrl = "/dashboard";

    ngOnInit(): void {
        this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/dashboard';

        this.loginForm = this.fb.group({
            email: ['', [Validators.email]],
            userName: [''],
            password: ['', Validators.required]
        });
    }

    onLoginSubmit(): void {
        if (this.loginForm.valid) {
            console.log('Submitting login form', this.loginForm.value); 
            this.loading = true;
            this.errorMessage = '';

            // authservice login call
            this.authService.login(this.loginForm.value).subscribe({
                next: (response) => {
                    console.log('Login successful', response);
                    this.loading = false;
                    this.router.navigate([this.returnUrl]);
                },
                error: (error) => {
                    console.error('Login failed', error);
                    this.loading = false;
                    this.errorMessage = error.error.message || 'Login failed. Please try again.';
                }
            })
        }
    }
}