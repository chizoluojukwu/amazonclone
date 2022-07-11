import { validateUserApi } from "../components/api/api"
import { useNavigate } from "react-router-dom";

export const validateUser = async () => {
    try {
        const status = await validateUserApi();
        console.log(status)
        return status;
    } catch (error) {
        if (error.data.error === 'TokenError') {
            console.error(error.data.message);
        } else {
            console.error(error);
        }
    }
}