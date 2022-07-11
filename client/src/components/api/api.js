import axios from "axios"
import { useDispatch } from "react-redux"

const API = axios.create({ baseURL: 'http://localhost:5000' });

// API.interceptors.response.use(config => {
    // console.log(config)
// })

export const login = (data) => API.post("/loginUser", data, { withCredentials: true }).catch(err => {throw err.response});
export const register = (data) => API.post("/registerUser", data).catch(err => {throw err.response})
export const getAccessToken = () => API.get('/refresh_token', { withCredentials: true } ).catch(err => {throw err.response})
export const logout = () => API.get('/logout', { withCredentials: true }).catch(err => {throw err.response})
export const getUserDetail = () => API.get('/getUser', { withCredentials: true }).catch(err => {throw err.response})
/**
 * validate user status
 * @function validateUserApi
 * @returns {string} validation from server that user is valid
 */
export const validateUserApi = async () => await API.get('/status', { withCredentials: true }).catch(err => {throw err.response});