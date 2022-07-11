// TODO: Write basket actions here
import { useDispatch } from "react-redux"


/**
 * @function addToBasketAction
 * @description An action function that adds an array of object data to the store.
 * 
 * Will be changed to a thunk function when having to make fetch request to the API.
 */
export const addToBasketAction = (id, title, image, price, rating) => {
    // const dispatch = useDispatch();

    return({
        type: 'ADD_TO_BASKET',
        item: {
            id: id,
            title: title,
            image: image,
            price: price,
            rating: rating
        },
    });
}

export const removeFromBasketAction = (id) => {
    // const dispatch = useDispatch();
    
    return({
        type: 'REMOVE_FROM_BASKET',
        id: id
    })
}