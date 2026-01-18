import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { Role } from '../../../Models/role.models';
import { RoleService } from '../../../Services/roleService';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-role-assign',
  standalone: true,
  imports: [ 
    CommonModule, 
    ReactiveFormsModule
  ],
  templateUrl: './roleAssign.html',
  styleUrl: './roleAssign.css'
})
export class RoleAssign implements OnInit {
  private fb = inject(FormBuilder);
  private roleService = inject(RoleService);
  
  assignForm!: FormGroup;
  availableRoles: Role[] = [];
  successMessage = '';
  errorMessage = '';
  loading = false;
  protected readonly title = signal('RoleAssign');


  ngOnInit(): void {
      this.assignForm = this.fb.group({
        email: ['', [Validators.required, Validators.email]],
        roleName: ['', Validators.required]
      });
  }

  loadRoles(): void {
    this.roleService.getAllRoles().subscribe({
      next: (response) => {
        this.availableRoles = response;
      },
      error: (error) => {
        console.error('Failed to load roles', error);
        this.errorMessage = 'Failed to load roles.';
      }
    })
  }

  onRoleAssignSubmit(): void {
    if (this.assignForm.valid) {
      this.loading = true;
      this.errorMessage = '';
      this.successMessage = '';
      
      this.roleService.assignRole(this.assignForm.value).subscribe({
        next: (response) => {
          this.loading = false;
          this.successMessage = "Role assigned successfully.";
          this.assignForm.reset();
        },
        error: (error) => {
          this.loading = false;
          this.errorMessage = error.error?.message || 'Failed to assign role.';
        }
      });
    }
  }
}