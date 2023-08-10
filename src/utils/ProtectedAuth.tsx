import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { IRootState } from '../store';

const ElementRoute = ({ children }: any) => {
    const { isLoggedIn } = useSelector((state: IRootState) => state.auth);
    const navigate = useNavigate();
    if (isLoggedIn) {
        navigate('/');
    } else {
        navigate('/auth/boxed-signin');
    }
    return children;
};
export default ElementRoute;
