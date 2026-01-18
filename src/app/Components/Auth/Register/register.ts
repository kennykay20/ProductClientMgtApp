import { Component, inject, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { Router, RouterLink, RouterOutlet } from "@angular/router";
import { AuthService } from "../../../Services/authService";
import { CommonModule } from "@angular/common";


@Component({
    selector: 'app-register',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, RouterLink],
    templateUrl: './register.html',
    styleUrl: './register.css'
})

export class Register implements OnInit {
    private fb = inject(FormBuilder);
    private authService = inject(AuthService);
    private router = inject(Router);
    
    registerForm!: FormGroup;
    errorMessage = '';
    successMessage = '';
    loading = false;


    ngOnInit(): void {
        this.registerForm = this.fb.group({
            email: ['', [Validators.required, Validators.email]],
            userName: ['', Validators.required],
            password: ['', [Validators.required, Validators.minLength(6)]],
            dateOfBirth: ['', Validators.required],
            role: ['User', Validators.required]
        });
    }

    onRegisterSubmit(): void {
        if (this.registerForm.valid) {
            this.loading = true;
            this.errorMessage = '',
            this.successMessage = '';

            const formValue = { ...this.registerForm.value };
            formValue.dateOfBirth = new Date(formValue.dateOfBirth).toISOString();
      
            // authservice register
            this.authService.register(formValue).subscribe({
                next: (response) => {
                    this.loading = false;
                    this.successMessage = "Registration successful! Redirecting to login...";
                    setTimeout(() => {
                        this.router.navigate(['/login']);
                    }, 2000);
                },
                error: (error) => {
                    this.loading = false;
                    this.errorMessage = error.error.message || 'Registration failed. Please try again.';
                }
            });
        }
    }
}