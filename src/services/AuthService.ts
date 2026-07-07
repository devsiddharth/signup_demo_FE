import axiosInstance from "../apis/axiosInstance";
import type { RegisterRequest } from "../interfaces/RegisterRequest";

export const serviceRegister = (data: RegisterRequest) => {
    return axiosInstance.post("/register", data);
};