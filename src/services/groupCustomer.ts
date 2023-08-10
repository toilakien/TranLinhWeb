// THIRD-PARTY IMPORT

// PROJECTS IMPORT
import axiosInstance from '../utils/axios';

export const getCustomerGroupApi = () => axiosInstance.get('/api/CustomerGroup/list');
export const getGroupCustomerGroupApi = () => axiosInstance.get('/api/CustomerGroup/list');
