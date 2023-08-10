// THIRD-PARTY IMPORT
import axios, { AxiosError, AxiosResponse } from 'axios';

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

// export const ToastError = (error: AxiosError): void => {
//     const severity = (error.response && getSeverity(error.response.status)) || 'error';
//     const message = error.response && getErrorMessage(error.response);

//     dispatch(
//         openSnackbar({
//             open: true,
//             severity: severity,
//             message,
//             anchorOrigin: { vertical: 'top', horizontal: 'right' },
//             variant: 'alert',
//             alert: {
//                 color: severity,
//             },
//             close: true,
//         })
//     );
// };

// export const ToastSuccess = (message: string): void => {
//     dispatch(
//         openSnackbar({
//             open: true,
//             severity: 'success',
//             message,
//             anchorOrigin: { vertical: 'top', horizontal: 'right' },
//             variant: 'alert',
//             alert: {
//                 color: 'success',
//             },
//             close: true,
//         })
//     );
// };

// export const getSeverity = (errStatus: number | undefined): 'error' | 'warning' => {
//     if (errStatus === 401) {
//         return 'error';
//     }
//     return 'error';
// };

// export const getErrorMessage = (error: AxiosResponse): string => {
//     if (error) {
//         return ` ${error.data && error.data.message ? ` ${error.data.message}` : ''}`;
//     }

//     return 'Wrong Services';
// };

export default axiosInstance;
