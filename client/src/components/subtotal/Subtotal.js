import React from "react";
import CurrencyFormat from "react-currency-format";

import "./Subtotal.css"

const Subtotal = ({ items, price }) => {
    return (
        <div className="subtotal">
            <CurrencyFormat 
                renderText={(value) => (
                    <>
                    {console.log(value)}
                        <p>
                            Subtotal ({items} items): <strong>{value}</strong>
                        </p>
                        <small className="subtotal__gift">
                            <input type="checkbox" />
                            This order contains a gift
                        </small>
                    </>
                )}
                decimalScale={2}
                value={price}
                displayType={"text"}
                thousandSeparator={true}
                prefix={"$"}                
            />

            <button>Proceed to Checkout</button>
        </div>
    );
}

export default Subtotal;