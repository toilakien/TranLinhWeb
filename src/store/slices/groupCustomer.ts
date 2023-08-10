// THIRD-PARTY IMPORT
import { createSlice } from '@reduxjs/toolkit';
import { dispatch } from '..';
import { getCustomerGroupApi } from '../../services/groupCustomer';

const initialState: any = {
    customerGroups: [],
};

const customerGroup = createSlice({
    name: 'customerGroup',
    initialState,
    reducers: {
        getCustomerGroupSuccess(state, action) {
            state.customerGroups = action.payload;
        },
    },
});

export default customerGroup.reducer;

export const { getCustomerGroupSuccess } = customerGroup.actions;
export function getCustomerGroup({ callback }: any) {
    return async () => {
        const response = await getCustomerGroupApi();

        dispatch(getCustomerGroupSuccess(response.data.data));
        if (callback && response) {
            callback(response);
        }
    };
}
