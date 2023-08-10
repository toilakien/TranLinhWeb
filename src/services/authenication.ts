// THIRD-PARTY IMPORT

// PROJECTS IMPORT
import axiosInstance from '../utils/axios';
interface LoginProps {
    username: string;
    password: string;
}
export const postLogin = (params: LoginProps) => axiosInstance.post(`/api/login/auth?Username=${params.username}&Password=${params.password}`);
