import Cookies from "universal-cookie"

import * as api from "../components/api/api.js"

export const login = (formData, navigate) => async(dispatch) => {
    try {
        const req = await api.login(formData)
        const { data } = req

        // cookie config
        const { key, value, options } = data.cookie;
        
        console.log(data)
        localStorage.setItem('token', data.refresh_token)

        console.log(key, value)
        // setting cookies but not finished, probably needs a function
        /**
         * @description sets a cookie using @package universal-cookie
         * @type string
         */
        let c = new Cookies()
        c.set(key, value, { maxAge:  new Date().getTime() +  1*60*60*1000, path: options.path })

        dispatch({ type: 'AUTH', data })

        navigate("/", { replace: true })
    
    } catch(err) {
        console.error(err)
    }
}

export const register = (formData, navigate) => async(dispatch) => {
    try {
        const req = await api.register(formData)
        const { data } = req
        
        console.log(data)
        dispatch({ type: 'AUTH', data })

        navigate("/", { replace: true })
    
    } catch(err) {
        console.error(err.data)
    }
}