// THIRD-PARTY IMPORT

// PROJECTS IMPORT
import axiosInstance from '../utils/axios';

export const getCustomerApi = () => axiosInstance.get('/api/Customer/list');
export const getGroupCustomerApi = () => axiosInstance.get('/api/CustomerGroup/list');
