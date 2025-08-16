import {configureStore} from "@reduxjs/toolkit";
import user from "../slices/userSlice.js";
import stats from "../slices/statsSlice.js";

export const store = configureStore({
    reducer: {user, stats}
});