import axios from "axios"

const API = axios.create({ baseURL: 'http://localhost:5000' });

export const login = (data) => API.post("/loginUser", data).catch(err => {throw err.response});
export const register = (data) => API.post("/registerUser", data).catch(err => {throw err.response})