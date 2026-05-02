function Cart({ cartItems, addToCart, removeFromCart, clearCart }) {
    const totalSum = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    return (
        <section className="cart-page">
            <h2 className="section-title">Кошик</h2>

            {cartItems.length === 0 ? (
                <p className="empty-text">Кошик порожній.</p>
            ) : (
                <>
                    <div className="cart-list">
                        {cartItems.map((item) => (
                            <div key={item.id} className="cart-item">
                                <div className="cart-item-info">
                                    <h4>{item.name}</h4>
                                    <p>Ціна: {item.price} грн</p>
                                    <p>Кількість: {item.quantity}</p>
                                    <p>Сума: {item.price * item.quantity} грн</p>
                                </div>

                                <div className="cart-actions">
                                    <button onClick={() => addToCart(item)}>+</button>
                                    <button onClick={() => removeFromCart(item.id)}>-</button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="cart-summary">
                        <h3>Загальна сума: {totalSum} грн</h3>
                        <button className="clear-btn" onClick={clearCart}>
                            Очистити кошик
                        </button>
                    </div>
                </>
            )}
        </section>
    );
}

export default Cart;