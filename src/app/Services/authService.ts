import { HttpClient } from "@angular/common/http";
import { inject, Injectable, PLATFORM_ID } from "@angular/core";
import { BehaviorSubject, Observable } from "rxjs";
import { tap } from 'rxjs/operators';
import { RegisterRequest, LoginRequest, LoginResponse } from "../Models/auth.models";
import { isPlatformBrowser } from "@angular/common";

@Injectable({
    providedIn: 'root'
})

export class AuthService {
    private http = inject(HttpClient);
    private platformId = inject(PLATFORM_ID);
    private baseUrl = 'https://localhost:7035/api/auth';
    private isBrowser: boolean;

    private isAuthenticatedSubject = new BehaviorSubject<boolean>(this.hasToken());
    public isAuthenticated$ = this.isAuthenticatedSubject.asObservable();

    constructor() {
        this.isBrowser = isPlatformBrowser(this.platformId);
        // Check authentication state only in browser
        if (this.isBrowser) {
            this.isAuthenticatedSubject.next(this.hasToken());
        }
    }

    private hasToken(): boolean {
        if(!this.isBrowser) return false;
        return !!localStorage.getItem('token');
    }

    register(request: RegisterRequest): Observable<any> {
        return this.http.post(`${this.baseUrl}/register`, request);
    }

    login(request: LoginRequest): Observable<LoginResponse> {
        return this.http.post<LoginResponse>(`${this.baseUrl}/login`, request)
        .pipe(
          tap(response => {
            this.setToken(response.token);
            if (this.isBrowser) {
                localStorage.setItem('userEmail', response.email);
            }
            if(response.token != null) {
                this.isAuthenticatedSubject.next(true);
            }
        })
      );
    }

    logout(): void {
        if(this.isBrowser) {
            localStorage.removeItem('token');
            localStorage.removeItem('userEmail');
        }
        this.isAuthenticatedSubject.next(false);
    }

    getToken(): string | null {
        if (!this.isBrowser) return null;
        return localStorage.getItem('token');
    }

    setToken(token: string): void {
        if(this.isBrowser) {
            localStorage.setItem('token', token);
        }
        this.isAuthenticatedSubject.next(true);
    }

    isAuthenticated(): boolean {
        return this.hasToken();
    }

    getUserEmail(): string | null {
        if(!this.isBrowser) return null;
        return localStorage.getItem('userEmail');
    }
}