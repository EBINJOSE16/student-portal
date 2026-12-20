import { createSlice } from '@reduxjs/toolkit'
const userslice = createSlice({
    name: "userslice",
    initialState: {
        users:
            JSON.parse(localStorage.getItem("users")) || [
                {
                    id: 1,
                    email: "student1@gmail.com",
                    password: "123456",
                },
                {
                    id: 2,
                    email: "student2@gmail.com",
                    password: "password123",
                },
                {
                    id: 3,
                    email: "student3@gmail.com",
                    password: "abc123",
                },
            ],

        user: JSON.parse(localStorage.getItem("user")) || null,

        isAuthenticated:
            JSON.parse(localStorage.getItem("isAuthenticated")) || false,
    },
    reducers: {
        userLogin: (state, action) => {
            state.user = action.payload;
            state.isAuthenticated = true;
            localStorage.setItem('user', JSON.stringify(state.user));
            localStorage.setItem('isAuthenticated', JSON.stringify(state.isAuthenticated));

        },
    }

})

export const { userLogin } = userslice.actions;
export default userslice.reducer;