import { combineReducers } from "redux";

import basketReducer from "./basket";
import { authReducer } from "./authReducer";

export const rootReducers = combineReducers({
    basket: basketReducer,
    auth: authReducer   
})