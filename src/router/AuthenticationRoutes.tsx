// THIRD-PARTY IMPORT
import { lazy } from 'react';
import GuestGuard from '../utils/route-guard/GuestGuard';
import BlankLayout from '../components/Layouts/BlankLayout';

// PROJECTS IMPORT

// VIEWS IMPORT
const AuthLogin = lazy(() => import('../pages/Authentication/LoginBoxed'));

const AuthenticationRoutes = {
    path: '/',
    element: (
        <GuestGuard>
            <BlankLayout />
        </GuestGuard>
    ),
    children: [
        {
            path: '/auth/boxed-signin',
            element: <AuthLogin />,
        },
    ],
};

export default AuthenticationRoutes;
