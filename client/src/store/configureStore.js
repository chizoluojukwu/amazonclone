import { createStore, compose, applyMiddleware } from "redux"
import thunk from "redux-thunk"

import { authReducer } from "../reducer/authReducer"

export const store = createStore(authReducer, compose(applyMiddleware(thunk)))
