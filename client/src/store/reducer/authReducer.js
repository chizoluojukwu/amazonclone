const initialState = {
    user: {},
    isLogged: null,
}

export const authReducer = (state = initialState, action) => {
    switch (action.type) {
        case 'SIGN_UP':
            return { ...state,  isLogged: true }
        case 'LOGIN':
            // console.log(action)
            // Change the token object to something else
            return { ...state, isLogged: true }              
        case 'GET_USER_DETAIL':
            // console.log(action.payload)
            return { ...state, user: { ...state.user, email: action.payload.email } }
        case 'USER_IS_LOGGED_IN':
            return {...state, isLogged: action.payload}
        case 'AUTH_ERROR':
            return { ...state, isLogged: false}
        default:
            return state;
    }
}