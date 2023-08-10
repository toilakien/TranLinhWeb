import { combineReducers, configureStore } from '@reduxjs/toolkit';
import themeConfigSlice from './themeConfigSlice';

//import reducers
import loadingReducer from './slices/loading';
import customerReducer from './slices/customer';
import customerGroupReducer from './slices/groupCustomer';
import authReducer from './slices/authReducer';

const rootReducer = combineReducers({
    themeConfig: themeConfigSlice,
    loading: loadingReducer,
    auth: authReducer,
    customer: customerReducer,
    customerGroup: customerGroupReducer,
});

const store = configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) => getDefaultMiddleware({ serializableCheck: false, immutableCheck: false }),
});

export default store;
export type IRootState = ReturnType<typeof rootReducer>;
const { dispatch } = store;
export { dispatch };
