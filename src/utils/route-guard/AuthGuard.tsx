// THIRD-PARTY IMPORT
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';

// PROJECTS IMPORT

const AuthGuard = ({ children }: any) => {
    const { isLoggedIn } = useAuth();

    const navigate = useNavigate();

    useEffect(() => {
        if (!isLoggedIn) {
            navigate('/auth/boxed-signin', { replace: true });
        }
    }, [isLoggedIn, navigate]);

    return children;
};

export default AuthGuard;
