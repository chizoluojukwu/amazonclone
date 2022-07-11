import { Link } from "react-router-dom";
import { Search, ShoppingBasket } from "@mui/icons-material";
import { useEffect } from "react";
import { useSelector } from "react-redux"

import classes from "./Header.module.css"
import Option from "./Option";
import { useStateValue } from "../../reducer/StateProvider";

const Header = () => {
    const [{ basket }, dispatch] = useStateValue();
    // const token = useSelector(state => state.token)

    // useEffect(() => {
    //     console.log(token)        
    // }, [token])

    return (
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
                <Link to='/login'>
                    <Option optionOne='Hello Guest' optionTwo='Sign In' />
                </Link>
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
    );
}

export default Header;