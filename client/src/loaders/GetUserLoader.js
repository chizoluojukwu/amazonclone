import { useDispatch } from "react-redux"
import { GetUserDetail } from "../store/actions/auth"
import { getUserDetail, validateUserApi } from "../components/api/api"

export const getuserloader = (dispatch) => {
    dispatch(GetUserDetail());
}