import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";

import Subtotal from "../subtotal/Subtotal";
import classes from "./Checkout.module.css"
import CheckoutProduct from "./CheckoutProduct";

const Checkout = () => {
    const dispatch = useDispatch();
    const [price, setPrice] = useState(0);
    const user = useSelector(state => state.auth.user)
    const basket = useSelector(state => state.basket.basket)
    console.log(basket.length)

    // console.log(basket.map((i, j) => {
    //     return i.title
    // }))
    // console.log(basket)

    
    useEffect(() => {
        const totalPrice = () => {
            let p = ['price']
            return basket.map((priceProp) => {
                    // console.log(priceProp[p]);
                    return priceProp[p]
                }).reduce((prev, curr) => {
                    return (prev + curr)
                })
        }
        basket.length > 0 ? setPrice(totalPrice()) : setPrice(0);
    }, [basket])

    console.log(price)
    // console.log(totalPrice())
// console.log(basket.basket)
//     basket.basket.map((item, i) => {
//         console.log(item)
//     })

    return (
        <div className={classes.checkout}>
            <div className="checkout__left">
                <img
                    className={classes.checkout__ad}
                    src="https://images-na.ssl-images-amazon.com/images/G/02/UK_CCMP/TM/OCC_Amazon1._CB423492668_.jpg"
                    alt=""
                />

                <div>
                    <h3>Hello, {user ? user.email : 'Guest'}</h3>
                    <h2 className={classes.checkout__title}>Your shopping Basket</h2>

                    {/* {basket.map((i, j) => { */}
                    {/* return <li key={j}><Product id={i.id} title={i.title} image={i.image} price={i.price} rating={i.rating} fromBasket={true}/></li> */}
                    {/* })} */}
                    {/* My original code before i decided to change it */}

                    {/* <CheckoutProduct
                        // key={i}
                        id={12}
                        title={"This is a test title"}
                        image="https://images-na.ssl-images-amazon.com/images/I/51Zymoq7UnL._SX325_BO1,204,203,200_.jpg"
                        price={37.99}
                        rating={3} />
                    <CheckoutProduct
                        // key={i}
                        id={12}
                        title={"This is a test title"}
                        image="https://images-na.ssl-images-amazon.com/images/I/51Zymoq7UnL._SX325_BO1,204,203,200_.jpg"
                        price={37.99}
                        rating={3} /> */}
                    {/*typeof basket === Array &&*/ basket.map((item, i) => {
                            return <CheckoutProduct
                                key={i}
                                id={item.id}
                                title={item.title}
                                image={item.image}
                                price={item.price}
                                rating={item.rating} />
                        })}

                </div>

            </div>

            <div className="checkout__right">
                <Subtotal items={basket.length} price={price} />
            </div>
        </div>
    );
}

export default Checkout;