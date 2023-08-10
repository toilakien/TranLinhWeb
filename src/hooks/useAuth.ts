// THIRD-PARTY IMPORT
import { useContext } from 'react';

// PROJECTS IMPORT
import AuthContext from '../contexts/JWTContext';

const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) throw new Error('context must be use inside provider');

    return context;
};

export default useAuth;
