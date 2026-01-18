import { BehaviorSubject, Observable } from "rxjs";
import { Role, RoleAssignRequest, RoleCreateRequest, UserRolesResponse } from "../Models/role.models";
import { HttpClient } from "@angular/common/http";
import { Injectable, inject } from "@angular/core";


@Injectable({
    providedIn: 'root'
})
export class RoleService {
    private http = inject(HttpClient);
    private baseUrl = 'https://localhost:7035/api/roles';

    createRole(request: RoleCreateRequest): Observable<any> {
        return this.http.post<any>(`${this.baseUrl}/create`, request);
    }

    getAllRoles(): Observable<Role[]> {
        return this.http.get<Role[]>(`${this.baseUrl}/getAll`);
    }

    getUserRoles(email: string): Observable<UserRolesResponse> {
        return this.http.get<UserRolesResponse>(`${this.baseUrl}/user/${email}`);
    }

    assignRole(request: RoleAssignRequest): Observable<UserRolesResponse> {
        return this.http.post<UserRolesResponse>(`${this.baseUrl}/assign`, request);
    }
}