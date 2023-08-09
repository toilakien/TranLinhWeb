// THIRD-PARTY IMPORT
import { stringify } from 'qs';

// PROJECTS IMPORT
import axiosInstance from '../utils/axios';

export const postLogin = (params: any) => axiosInstance.post('/api/users/login', stringify(params));
