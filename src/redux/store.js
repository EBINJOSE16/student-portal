import {configureStore} from '@reduxjs/toolkit';

import userReducer from "./userslice"

const store =configureStore({
        reducer:{
         
            userstate:userReducer
        }


});
export default store;