import React, { Suspense } from 'react';
import ReactDOM from 'react-dom/client';

// Perfect Scrollbar
import 'react-perfect-scrollbar/dist/css/styles.css';

// Tailwind css
import './tailwind.css';

// i18n (needs to be bundled)
import './i18n';

// Router
import { BrowserRouter, RouterProvider } from 'react-router-dom';

// Redux
import { Provider } from 'react-redux';
import store from './store/index';
import { JWTProvider as AuthProvider } from './contexts/JWTContext';
import ThemeRoutes from './router';
import { ConfigProvider } from './contexts/ConfigContext';
import './assets/css/styles.css';
ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
    <React.StrictMode>
        <Suspense>
            <Provider store={store}>
                <ConfigProvider>
                    <BrowserRouter basename="/">
                        <AuthProvider>
                            <ThemeRoutes />
                        </AuthProvider>
                    </BrowserRouter>
                </ConfigProvider>
            </Provider>
        </Suspense>
    </React.StrictMode>
);
