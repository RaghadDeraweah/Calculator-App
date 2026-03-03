import api from "./axios";
type signupProps={
    name:string;
    email:string;
    password:string;
}
type signinProps={
    email:string;
    password:string;
}
export async function signup(data: signupProps) {
    return api.post("/auth/signup", data)  
}
export async function signin(data: signinProps) {
    return api.post("/auth/signin", data)  
}