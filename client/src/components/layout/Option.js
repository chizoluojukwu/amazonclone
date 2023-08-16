import classes from "./Option.module.css"

const Option = ({ optionOne, optionTwo, basketCount }) => {
    return (
        <div className={classes.header__option}>
            {optionOne && <span className={classes.header__optionLineOne}>{optionOne}</span>}
            {optionTwo && <span className={classes.header__optionLineTwo}>{optionTwo}</span>}
            {basketCount && <span className={[classes.header__optionLineTwo, classes.header__basketCount]}>{basketCount}</span>}
        </div>
    );
}

export default Option;