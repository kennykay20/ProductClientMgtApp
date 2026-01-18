
export interface RoleCreateRequest {
    roleName: string;
    Description: string;
}

export interface RoleAssignRequest {    
    email: string;
    roleName: string;
}

export interface RoleAssignResponse {
    message: string;
}

export interface UserRolesResponse {
    email: string;
    roles: string[];
}

export interface Role {
    id?: string;
    roleName: string;
    description: string;
}



