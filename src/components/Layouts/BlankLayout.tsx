import { PropsWithChildren } from 'react';
import App from '../../App';
import { Outlet } from 'react-router-dom';

const BlankLayout = () => {
    return (
        <App>
            <div className="text-black dark:text-white-dark min-h-screen">
                <Outlet />
            </div>
        </App>
    );
};

export default BlankLayout;
