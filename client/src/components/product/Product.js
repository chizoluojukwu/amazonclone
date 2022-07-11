import "./Product.css"
import { useDispatch } from "react-redux";
import { addToBasketAction } from "../../store/actions/basket";

const Product = ({ id, title, image, price, rating, toBasket, fromBasket}) => {
    const dispatch = useDispatch();
    
    const addToBasket = () => {
        // dispatch the item into the data layer
        // totally did yoink this comment
        dispatch(addToBasketAction(id, title, image, price, rating))
    }

    // const removeFromBasket = () => {
    //     dispatch({
    //         type: 'REMOVE_FROM_BASKET',
    //         item
    //     })
    // }

    return (
        <div className="product">
            <div className="product__info">
                <p>{title}</p>
                <p className="product__price">
                    <small>$</small>
                    <strong>{price}</strong>
                </p>
                <div className='product__rating'>
                    {Array(rating)
                        .fill()
                        .map((_, i) => (
                            <p key={i}>⭐</p>
                        ))}
                </div>
            </div>

            <img
                src={image}
                alt=""
            />

            {toBasket && <button onClick={addToBasket}>Add to Basket</button>}
            {/* {fromBasket && <button onClick={removeFromBasket}>Remove from Basket</button>} */}

        </div>
    );
}

export default Product;