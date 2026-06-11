import CartItemQuantity from "./CartItemQuantity.jsx"; 

function CartItem ({item, addToCart, removeFromCart}) {
    return (
        <li className="cart-item">
            <div>
                {item.image} {item.name}
            </div>
            <CartItemQuantity item={item} removeFromCart={removeFromCart} addToCart={addToCart} />
        </li>
    )
}


export default CartItem;