import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Role } from '../../../Models/role.models';
import { RoleService } from '../../../Services/roleService';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-role-list',
  standalone: true,
  imports: [
    CommonModule
  ],
  templateUrl: './roleList.html',
  styleUrl: './roleList.css'
})
export class RoleList implements OnInit {
  private roleService = inject(RoleService);

  protected readonly title = signal('RoleList');
  roles: Role[] = [];
  loading = false;
  errorMessage = '';

  

  ngOnInit(): void {
      this.loadRoles();
  }

  loadRoles(): void {
    this.loading = true;
    this.errorMessage = '';

    this.roleService.getAllRoles().subscribe({
      next: (response) => {
        this.loading = false;
        this.roles = response;
      },
      error: (error) => {
        this.loading = false;
        this.errorMessage = 'Failed to load roles.';
      }
    });
  }
}