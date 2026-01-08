import { createSlice } from '@reduxjs/toolkit';

interface InquiryState {
    items: any[];
}

const initialState: InquiryState = {
    items: [],
};

const inquirySlice = createSlice({
    name: 'inquiry',
    initialState,
    reducers: {
        addToInquiry: (state, action) => {
            state.items.push(action.payload);
        },
    },
});

export const { addToInquiry } = inquirySlice.actions;
export default inquirySlice.reducer;
