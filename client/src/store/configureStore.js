// import { legacy_createStore as createStore, compose, applyMiddleware } from "redux"
import { configureStore } from "@reduxjs/toolkit"
import thunk from "redux-thunk"

import { rootReducers } from "./reducer"

// export const store = createStore(rootReducers, compose(applyMiddleware(thunk)))
export const store = configureStore({ 
    reducer: rootReducers,
    middleware: [thunk],
})