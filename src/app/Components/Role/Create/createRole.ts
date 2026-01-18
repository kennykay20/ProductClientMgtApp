import { Component, inject, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { RoleService } from "../../../Services/roleService";
import { CommonModule } from "@angular/common";
import { RouterOutlet } from "@angular/router";


@Component({
  selector: 'app-role-create',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './createRole.html',
  styleUrls: ['./createRole.css']
})

export class RoleCreate implements OnInit {
    private fb = inject(FormBuilder);
    private roleService = inject(RoleService)
    
    roleForm!: FormGroup;
    errorMessage = '';
    successMessage = '';
    loading = false;


    ngOnInit(): void {
        this.roleForm = this.fb.group({
            roleName: ['', Validators.required],
            Description: ['', Validators.required]
        });
    }

    onRoleCreateSubmit(): void {
        if (this.roleForm.valid) {
            this.loading = true;
            this.errorMessage = '';
            this.successMessage = '';

            // role service create
            this.roleService.createRole(this.roleForm.value).subscribe({
                next: (response) => {
                    this.loading = false;
                    this.successMessage = "Role created successfully.";
                    this.roleForm.reset();
                },
                error: (error) => {
                    this.loading = false;
                    this.errorMessage = error.error.message || 'Role creation failed. Please try again.';
                }
            });
        }
    }
}