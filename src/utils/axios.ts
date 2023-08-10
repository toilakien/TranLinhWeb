// THIRD-PARTY IMPORT
import axios from 'axios';

// PROJECTS IMPORT

const axiosInstance = axios.create({ baseURL: 'https://apipos.suadienthoaihaiphong.vn' });

axiosInstance.interceptors.response.use(
    (response) => {
        return response;
    },
    async (error) => {
        return Promise.reject((error.response && error.response.data) || 'Wrong Services');
    }
);

export default axiosInstance;
