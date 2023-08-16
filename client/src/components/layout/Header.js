import { Link, Outlet, useNavigate, useLoaderData } from "react-router-dom";
import { Search, ShoppingBasket } from "@mui/icons-material";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux"

// TODO: Refractor code
import classes from "./Header.module.css"
import Option from "./Option";
import { logout } from "../api/api";

// TODO: Add action functions when handling logout and sign in
const Header = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    
    // const userStatus = useLoaderData();
    const basket = useSelector(state => state.basket.basket)
    const user = useSelector(state => state.auth.user)
    // console.log(user)
    const [userInfo, setUserInfo] = useState('')
    // console.log(userStatus);
    useEffect(() => {
        console.log(user)
        setUserInfo(user.email)
        
    }, [user]);
    
    const handleLogout = async () => {
        try {
            await logout();
            navigate("/")
        } catch (err) {
            console.error(err)
        } 
    }

    return (
        <>
        <div className={classes.header}>
            <Link to='/'>
                <img
                    className={classes.header__logo}
                    src="http://pngimg.com/uploads/amazon/amazon_PNG11.png"
                />
            </Link>

            <div className={classes.header__search}>
                <input
                    className={classes.header__searchInput}
                    type='text'
                />
                <Search className={classes.header__searchIcon} />
            </div>

            <div className={classes.header__nav}>
            {/* {console.log(typeof userInfo)} */}
                {
                    
                    (userInfo /*&& typeof userInfo === String*/) 
                    ?
                    <Link to="/" onClick={handleLogout}>
                        <Option optionOne={userInfo} optionTwo='Logout' />
                    </Link>
                    : 
                    <Link to='/login'>
                        <Option optionOne='Hello Guest' optionTwo='Sign In' />
                    </Link>
                }
                
                <Option optionOne='Returns' optionTwo='& Orders' />
                <Option optionOne='Your' optionTwo='Prime' />
            </div>
            <Link to='/checkout'>
                <div className={classes.header__optionBasket}>
                    <ShoppingBasket />

                    <Option basketCount={basket?.length} />
                </div>
            </Link>

        </div>
        </>
    );
}

export default Header;