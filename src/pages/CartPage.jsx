import Cart from "../components/Cart";

function CartPage({ cartItems, addToCart, removeFromCart, clearCart }) {
    return (
        <Cart
            cartItems={cartItems}
            addToCart={addToCart}
            removeFromCart={removeFromCart}
            clearCart={clearCart}
        />
    );
}

export default CartPage;