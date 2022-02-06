export const initialState = {
    basket: [],
};

const reducer = (state, action) => {
    console.log(action)
    switch (action.type) {
        case 'ADD_TO_BASKET':
            console.log(action.item)
            return {
                ...state,
                basket: [...state.basket, action.item]
            };
        case 'REMOVE_FROM_BASKET':
            // Find the index of the selected basket item
            const index = state.basket.findIndex((basketItem) => basketItem.id === action.id);

            // Store a copy of the current state
            let newBasket = [...state.basket];

            if(index >= 0) {
                // From the item from the basket
                newBasket.splice(index, 1);
            } else {
                console.warn(`Can't remove product (id: ${action.id}) as it's not in basket`);                
            };

            return {
                ...state,
                basket: newBasket
            };
        default:
            return state;
    };
};

export default reducer;