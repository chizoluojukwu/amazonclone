const initialState = {
    user: [],
    isLogged: false,
    token: ''
}

export const authReducer = (state = initialState, action) => {
    switch(action.type) {
        case 'AUTH':
            // console.log(action)
            return { ...state, token: action.data.refreshToken }
        default:
            return state;
    }
}