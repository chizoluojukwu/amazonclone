import classes from "./Option.module.css"

const Option = (props) => {
    return (
        <div className={classes.header__option}>
            {props.optionOne && <span className={classes.header__optionLineOne}>{props.optionOne}</span>}
            {props.optionTwo && <span className={classes.header__optionLineTwo}>{props.optionTwo}</span>}
            {props.basketCount && <span className={classes.header__optionLineTwo, classes.header__basketCount}>{props.basketCount}</span>}
        </div>
    );
}

export default Option;