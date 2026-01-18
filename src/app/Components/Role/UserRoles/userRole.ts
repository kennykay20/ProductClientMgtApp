import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink, RouterOutlet } from '@angular/router';
import { UserRolesResponse } from '../../../Models/role.models';
import { RoleService } from '../../../Services/roleService';
import { AuthService } from '../../../Services/authService';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-role',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './userRole.html',
  styleUrl: './userRole.css'
})
export class UserRole implements OnInit {
  private fb = inject(FormBuilder);
  private roleService = inject(RoleService);
  private authService = inject(AuthService);
  
  searchForm!: FormGroup;
  userRoles: UserRolesResponse | null = null;
  loading = false;
  errorMessage = '';
  protected readonly title = signal('UserRole');

  

  ngOnInit(): void {
      this.searchForm = this.fb.group({
        email: ['', [Validators.required, Validators.email]]
      });

      // Pre-fill with current user's email
      const currentEmail = this.authService.getUserEmail();
      if (currentEmail) {
        this.searchForm.patchValue({ email: currentEmail });
      }
  }

  onSearch(): void {
    if(this.searchForm.valid) {
      this.loading = true;
      this.errorMessage = '';

      this.roleService.getUserRoles(this.searchForm.value.email).subscribe({
        next: (response) => {
          this.loading = false;
          this.userRoles = response;
        },
        error: (error) => {
          this.loading = false;
          this.errorMessage = 'Failed to load user roles.';
          this.userRoles = null;
        }
      })
    }
  }
}