// THIRD-PARTY IMPORT
import { useRoutes } from 'react-router-dom';

// VIEWS IMPORT
import Error from '../pages/Pages/Error404';
import MainRoutes from './MainRoutes';
import AuthenticationRoutes from './AuthenticationRoutes';

export default function ThemeRoutes() {
    return useRoutes([{ path: '*', element: <Error /> }, MainRoutes, AuthenticationRoutes]);
}
