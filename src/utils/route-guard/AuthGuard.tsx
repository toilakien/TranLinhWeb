// THIRD-PARTY IMPORT
import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { IRootState } from '../../store';
import useAuth from '../../hooks/useAuth';

// PROJECTS IMPORT

const AuthGuard = ({ children }: any) => {
    const { isLoggedIn } = useAuth();
    console.log(isLoggedIn);

    const navigate = useNavigate();

    useEffect(() => {
        if (!isLoggedIn) {
            navigate('/auth/boxed-signin', { replace: true });
        }
    }, [isLoggedIn, navigate]);

    return children;
};

export default AuthGuard;
