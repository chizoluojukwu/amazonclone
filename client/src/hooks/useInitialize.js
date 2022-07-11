import { useDispatch, useSelector } from "react-redux"
import { GetAccessTokenAction, GetUserDetail } from "../store/actions/auth";
import { validateUser } from "../services/validateUser";
import { useNavigate } from "react-router-dom";

export const useInitialize = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    return async () => {
        try {
            // validate user state


            await validateUser()
            // dispatch(GetAccessTokenAction(navigate))
            dispatch(GetUserDetail())
        } catch (error) {
            navigate("/login", { replace: true })
            throw error
        }
    }
}