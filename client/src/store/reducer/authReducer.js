const initialState = {
    user: {},
    isLogged: false,
}

export const authReducer = (state = initialState, action) => {
    switch (action.type) {
        case 'SIGN_UP':
            return { ...state,  user: action.payload.user }
        case 'LOGIN':
            // console.log(action)
            // Change the token object to something else
            return { ...state, token: action.payload }
        case 'GET_ACCESS_TOKEN':
            // console.log(action.payload)
            // Change the accessToken object to something else 
            // since access_token will be stored in the cookies with http only 
            return { ...state, accessToken: action.payload }
        case 'GET_USER_DETAIL':
            return { ...state, user: action.payload }
        default:
            return state;
    }
}