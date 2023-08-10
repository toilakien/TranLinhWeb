import { combineReducers, configureStore } from '@reduxjs/toolkit';
import themeConfigSlice from './themeConfigSlice';
//import reducers
import loadingReducer from './slices/loading';

const rootReducer = combineReducers({
    themeConfig: themeConfigSlice,
    loading: loadingReducer,
});

const store = configureStore({
    reducer: rootReducer,
});
export default store;
export type IRootState = ReturnType<typeof rootReducer>;
const { dispatch } = store;
export { dispatch };
