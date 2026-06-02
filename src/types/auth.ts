export interface LoginRequest {

    username: string,
    password: string
}

export interface APIReponse<T>{

    code: number,
    message: string,
    result: T,
}