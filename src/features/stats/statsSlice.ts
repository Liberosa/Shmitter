import type {PayloadAction} from "@reduxjs/toolkit";
import {createSlice} from "@reduxjs/toolkit";

interface StatsState {
    followers: number;
    following: number;
}

interface ChangeStatsPayload {
    statsType: keyof StatsState;
    sum: number;
}

const initialState: StatsState = {
    followers: 0,
    following: 0
};

const statsSlice = createSlice({
    name: 'stats',
    initialState,
    reducers: {
        changeStats: {
            reducer: (state, action: PayloadAction<ChangeStatsPayload>) => {
                const res = state[action.payload.statsType] + action.payload.sum;
                state[action.payload.statsType] = res >= 0 ? res : 0;
            },
            prepare: (statsType: keyof StatsState, sum: number) => ({payload: {statsType, sum}})
        }
    }
});

export const {changeStats} = statsSlice.actions;
export default statsSlice.reducer;