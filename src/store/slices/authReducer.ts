// PROJECTS IMPORT
// import { InitialLoginContextProps } from '~/types/authentication';

interface AuthReducerActionProps {
    type: string;
    payload?: any;
}

const initialState: any = {
    isLoggedIn: false,
    isInitialized: false,
    user: null,
};

const authReducer = (state = initialState, action: AuthReducerActionProps) => {
    switch (action.type) {
        case 'LOGIN': {
            const { user } = action.payload!;
            return {
                ...state,
                isLoggedIn: true,
                isInitialized: true,
                user,
            };
        }
        case 'LOGOUT': {
            return {
                ...state,
                isInitialized: true,
                isLoggedIn: false,
                user: null,
            };
        }
        default: {
            return { ...state };
        }
    }
};

export default authReducer;
