import {legacy_createStore as createStore} from "redux";
import {reducer} from "../reducer/reducer.js";

const initialState = {
    user: {
        name: 'Monster',
        avatar: 'https://gravatar.com/avatar/000?d=monsterid'
    },
    stats: {
        followers: 0,
        following: 0
    }
}
export const store = createStore(reducer,initialState);