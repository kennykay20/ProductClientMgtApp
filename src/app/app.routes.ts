import { Routes } from '@angular/router';
import { AuthGuard } from './Guards/auth.guard';

export const routes: Routes = [
    {
        path: '',
        redirectTo: '/login',
        pathMatch: 'full'
    },
    {   
        path: 'login',
        loadComponent: () => import('./Components/Auth/Login/login').then(m => m.Login)
    },
    {
        path: 'register',
        loadComponent: () => import('./Components/Auth/Register/register').then(m => m.Register)
    },
    {   
        path: 'dashboard',
        loadComponent: () => import('./Components/Dashboard/dashboard').then(m => m.Dashboard)
    },
    {
        path: 'roles/create',
        loadComponent: () => import('./Components/Role/Create/createRole').then(m => m.RoleCreate),
        canActivate: [AuthGuard]
    },
    {
        path: 'roles/list',
        loadComponent: () => import('./Components/Role/RoleList/roleList').then(m => m.RoleList),
        canActivate: [AuthGuard]
    },
    {
        path: 'roles/user',
        loadComponent: () => import('./Components/Role/UserRoles/userRole').then(m => m.UserRole),
        canActivate: [AuthGuard]
    },
    {
        path: 'roles/assign',
        loadComponent: () => import('./Components/Role/RoleAssign/roleAssign').then(m => m.RoleAssign),
        canActivate: [AuthGuard]
    },
    { 
        path: 'products/create', 
        loadComponent: () => import('./Components/Products/Create/createProduct').then(m => m.CreateProduct),
        canActivate: [AuthGuard]
    },
    { 
        path: 'products/list', 
        loadComponent: () => import('./Components/Products/List/productList').then(m => m.ProductList),
        canActivate: [AuthGuard]
    },
    { 
        path: 'products/:id', 
        loadComponent: () => import('./Components/Products/Details/productDetail').then(m => m.ProductDetail),
        canActivate: [AuthGuard]
    },
    { 
        path: 'products/edit/:id', 
        loadComponent: () => import('./Components/Products/Edit/editProduct').then(m => m.EditProduct),
        canActivate: [AuthGuard]
    },
    {
        path: '**',
        redirectTo: '/login'
    }
];
