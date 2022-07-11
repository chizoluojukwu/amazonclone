import Cookies from "universal-cookie"
import { useNavigate } from "react-router-dom"

import * as api from "../../components/api/api.js"
import { getAccessToken } from "../../components/api/api.js"

export const login = (formData, navigate) => async (dispatch) => {
    try {
        const response = await api.login(formData)

        dispatch({ type: 'LOGIN', payload: response.data })

        navigate("/", { replace: true })

    } catch (err) {
        console.error(err)
    }
}

export const register = (formData, navigate) => async (dispatch) => {
    try {
        const response = await api.register(formData)

        dispatch({ type: 'SIGN_UP', payload: response.data })

        navigate("/", { replace: true })

    } catch (err) {
        console.error(err.data)
    }
}

export const GetAccessTokenAction = (navigate) => {
    return async (dispatch) => {
        const response = await getAccessToken()
        try {
            console.log(`%cGot token response: ${JSON.stringify(response)}`, "background-color: grey; color: black")
            dispatch({ type: 'GET_ACCESS_TOKEN' })            
        
        } catch (err) {
            console.error(err)
            dispatch({ type: 'ACCESS_TOKEN_ERROR', payload: response.data.msg })
            navigate("/login", { replace: true })
        }
    }   
}

export const GetUserDetail = () => {
    return async (dispatch) => {
        try {
            const response = await api.getUserDetail();
            // console.log(response.data)
            dispatch({ type: 'GET_USER_DETAIL', payload: response.data.msg});
        } catch (error) {
            console.log(`%c${JSON.stringify(error)}`, "background-color: black; color: red")
        }
    }
}