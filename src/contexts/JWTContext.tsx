// THIRD-PARTY IMPORT
import jwtDecode from 'jwt-decode';
import React, { createContext, ReactElement, useEffect, useReducer } from 'react';
import { useNavigate } from 'react-router-dom';
// PROJECTS IMPORT
import authReducer from '../store/slices/authReducer';
import axiosInstance from '../utils/axios';
import { postLogin } from '../services/authenication';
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
    console.log(state);

    useEffect(() => {
        const init = async () => {
            try {
                const accessToken = localStorage.getItem('access-token');
                if (accessToken && verifyToken(accessToken)) {
                    setSession(accessToken);

                    // const response = await getUser();
                    // const user = response.data;

                    // setUser(user);
                    dispatch({
                        type: 'LOGIN',
                        payload: {
                            isLoggedIn: true,
                            // user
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
        const response = await postLogin({ username, password });
        const loginJson: any = JSON.parse(response.data.data);
        const { token, fullName, userId } = loginJson;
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
