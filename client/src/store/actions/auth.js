import * as api from "../../components/api/api.js"

export const login = (formData, navigate) => async (dispatch) => {
    try {
        const response = await api.login(formData)

        dispatch({ type: 'LOGIN', payload: response.data })

        navigate("/")        

    } catch (err) {
        console.error(err)
    }
}

export const register = (formData, navigate) => async (dispatch) => {
    try {
        const response = await api.register(formData)

        dispatch({ type: 'SIGN_UP', payload: response.data })

        navigate("/")

    } catch (err) {
        console.error(err)
    }
}

export const GetUserDetail = () => async (dispatch) => {
    try {
        const response = await api.getUserDetail();
        // console.log(response.data)
        dispatch({ type: 'GET_USER_DETAIL', payload: response.data});
    } catch (error) {
        console.log(`%c${JSON.stringify(error)}`, "background-color: rgba(255, 255, 255, 0); color: rgba(255, 0, 0, 0.8)")
    }
    
}