import classes from "./Home.module.css"
import Product from "../product/Product";
import Header from "../layout/Header";

const Home = () => {
    return (
        <>
            {/* <Header /> */}
            <div className={classes.home}>
                <div className="home__container">
                    <img
                        className={classes.home__image}
                        src="https://images-eu.ssl-images-amazon.com/images/G/02/digital/video/merch2016/Hero/Covid19/Generic/GWBleedingHero_ENG_COVIDUPDATE__XSite_1500x600_PV_en-GB._CB428684220_.jpg"
                        alt=""
                    />
                </div>

                <div className={classes.home__row}>
                    <Product id={342} toBasket={true} title='The lean startup' image='https://images-na.ssl-images-amazon.com/images/I/51Zymoq7UnL._AC_SY400_.jpg' price={20.99} rating={2} />
                    <Product toBasket={true} title='The lean startup: How constant Innovation creates radically successful businesses paperback' price={99.99} rating={4} image='https://images-na.ssl-images-amazon.com/images/I/51Zymoq7UnL._SX325_BO1,204,203,200_.jpg' />
                </div>

                <div className={classes.home__row}>
                    <Product toBasket={true} />
                    <Product toBasket={true} />
                    <Product toBasket={true} />
                </div>

                <div className={classes.home__row}>
                    {/* <Product /> */}
                </div>
            </div>            
        </>
    );
}

export default Home;