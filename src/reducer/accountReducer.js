import {CHANGEAVATAR, CHANGESTATFOLLOWERS, CHANGESTATFOLLOWING, CHANGEUSERNAME} from "../actions/accountActions.js";


export const accountReducer = (state, action,) => {
    switch (action.type) {
        case CHANGESTATFOLLOWING:
            return { ...state, following: Math.max(0, state.following + action.payload) };
        case CHANGESTATFOLLOWERS:
        return { ...state, followers: Math.max(0, state.followers + action.payload) };

        case CHANGEUSERNAME:
            return {...state, name: action.payload ? action.payload : state.name};
        case CHANGEAVATAR:
            return {...state, avatar: action.payload  ? action.payload : state.avatar};
        default:
            return state;
    }
}