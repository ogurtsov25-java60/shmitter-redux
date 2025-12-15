import {createStore} from "redux";
import {accountReducer} from "../reducer/accountReducer.js";

const initialState = {
    avatar: 'https://gravatar.com/avatar/000?d=monsterid',
    name: 'Monster',
    followers: 42,
    following: 12,
};

export const store = createStore(accountReducer, initialState);