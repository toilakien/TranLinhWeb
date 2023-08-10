// THIRD-PARTY IMPORT
import jwtDecode from 'jwt-decode';
import React, { createContext, ReactElement, useEffect, useReducer } from 'react';
import { useNavigate } from 'react-router-dom';
// PROJECTS IMPORT
import authReducer from '../store/slices/authReducer';
import axiosInstance from '../utils/axios';
import { postLogin } from '../services/authenication';
import Swal from 'sweetalert2';
// import Loader from '~/ui-component/Loader';

const initialState: any = {
    isLoggedIn: false,
    isInitialized: false,
    user: null,
};

const verifyToken: (st: string) => boolean = (authToken) => {
    if (!authToken) {
        return false;
    }
    const decoded: any = jwtDecode(authToken);

    return decoded.exp > Date.now() / 1000;
};

const setSession = (accessToken?: string | null) => {
    if (accessToken) {
        localStorage.setItem('tlmb_token', accessToken);
        axiosInstance.defaults.headers.common.Authorization = `Bearer ${accessToken}`;
    } else {
        localStorage.removeItem('tlmb_token');
        delete axiosInstance.defaults.headers.common.Authorization;
    }
};

const setRefreshToken = (refreshToken?: string | null) => {
    if (refreshToken) {
        localStorage.setItem('refreshToken', refreshToken);
    } else {
        localStorage.removeItem('refreshToken');
    }
};

const setUser = (user?: any | null) => {
    if (user) {
        localStorage.setItem('user-information', JSON.stringify(user));
    } else {
        localStorage.removeItem('user-information');
    }
};

const JWTContext = createContext<any>(null);

export const JWTProvider = ({ children }: { children: ReactElement }) => {
    const [state, dispatch] = useReducer(authReducer, initialState);

    useEffect(() => {
        const init = async () => {
            try {
                const accessToken = localStorage.getItem('tlmb_token');
                const user = localStorage.getItem('user-information');
                if (accessToken && verifyToken(accessToken)) {
                    setSession(accessToken);

                    dispatch({
                        type: 'LOGIN',
                        payload: {
                            isLoggedIn: true,
                            user,
                        },
                    });
                } else {
                    const refreshToken = localStorage.getItem('refreshToken');
                    if (refreshToken) {
                        // const response = await postRefreshToken();
                        // const { access_token, refresh_token, userName } = response.data;
                        // setSession(access_token);
                        // setRefreshToken(refresh_token);
                        // setUser(userName);
                        dispatch({
                            type: 'LOGIN',
                            payload: {
                                isLoggedIn: true,
                            },
                        });
                    } else {
                        dispatch({
                            type: 'LOGOUT',
                        });
                    }
                }
            } catch (err) {
                dispatch({
                    type: 'LOGOUT',
                });
            }
        };

        init();
    }, []);

    const login = async (username: string, password: string) => {
        const showMessage = (msg: any, type: any) => {
            const toast: any = Swal.mixin({
                toast: true,
                position: 'top-end',
                showConfirmButton: false,
                timer: 3000,
                customClass: { container: 'toast' },
            });
            toast.fire({
                icon: type,
                title: msg,
                padding: '10px 20px',
            });
        };
        const response = await postLogin({ username, password });
        const loginJson: any = JSON.parse(response.data.data);
        if (response.data.success === false) {
            showMessage(response?.data?.errors[0], 'error');
        }
        const { token, fullName, userId } = loginJson;
        if (token) {
            showMessage('Login successfully !', 'success');
        }

        setSession(token);
        setUser({ fullName, userId });

        dispatch({
            type: 'LOGIN',
            payload: {
                isLoggedIn: true,
                user: { fullName, userId },
            },
        });
    };

    const logout = async () => {
        try {
            setSession(null);
            setRefreshToken(null);
            setUser(null);
            dispatch({ type: 'LOGOUT' });
            // }
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <JWTContext.Provider
            value={{
                ...state,
                login,
                logout,
            }}
        >
            {children}
        </JWTContext.Provider>
    );
};

export default JWTContext;
