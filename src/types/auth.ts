export interface LoginRequest {

    username: string,
    password: string
}

export interface APIResponse<T>{

    code: number,
    message: string,
    result: T,
}