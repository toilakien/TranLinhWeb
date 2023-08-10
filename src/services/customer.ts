// THIRD-PARTY IMPORT

// PROJECTS IMPORT
import axiosInstance from '../utils/axios';

export const getCustomer = (params: any) => axiosInstance.get('/api/users/login');
