// THIRD-PARTY IMPORT
import { createSlice } from '@reduxjs/toolkit';
import { dispatch } from '..';
import { getCustomerApi } from '../../services/customer';

const initialState: any = {
    customers: [],
};

const customer = createSlice({
    name: 'customer',
    initialState,
    reducers: {
        getCustomerSuccess(state, action) {
            state.customers = action.payload;
        },
    },
});

export default customer.reducer;

export const { getCustomerSuccess } = customer.actions;
export function getCustomer({ callback }: any) {
    return async () => {
        const response = await getCustomerApi();

        dispatch(getCustomerSuccess(response.data.data));
        if (callback && response) {
            callback(response);
        }
    };
}
