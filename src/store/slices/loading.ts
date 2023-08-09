// THIRD-PARTY IMPORT
import { createSlice } from '@reduxjs/toolkit';
import { useDispatch } from 'react-redux';
const dispatch = useDispatch();
const initialState: any = {
    loading: false,
};

const loading = createSlice({
    name: 'loading',
    initialState,
    reducers: {
        updateLoadingSuccess(state, action) {
            state.loading = action.payload;
        },
    },
});

export default loading.reducer;

export const { updateLoadingSuccess } = loading.actions;
export function updateLoading(status: boolean) {
    return dispatch(updateLoadingSuccess(status));
}
