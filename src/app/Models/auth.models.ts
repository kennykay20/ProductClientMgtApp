

export interface RegisterRequest {
    email: string;
    userName: string;
    password: string;
    dateOfBirth: string; // ISO string format
    role: string;
}

export interface LoginRequest {
    email: string;
    userName: string;
    password: string;
}

export interface LoginResponse {
    token: string;
    email: string;
    expressIn: number; // in seconds
}