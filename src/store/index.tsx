import { combineReducers, configureStore } from '@reduxjs/toolkit';
import themeConfigSlice from './themeConfigSlice';
//import reducers
import loadingReducer from './slices/loading';

const rootReducer = combineReducers({
    themeConfig: themeConfigSlice,
    loading: loadingReducer,
});

export default configureStore({
    reducer: rootReducer,
});

export type IRootState = ReturnType<typeof rootReducer>;
