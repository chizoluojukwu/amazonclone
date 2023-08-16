import { validateUserApi } from "../components/api/api"
import { useNavigate } from "react-router-dom";


export const validateUser = async () => {
    const status = await validateUserApi()    
    return status;
}