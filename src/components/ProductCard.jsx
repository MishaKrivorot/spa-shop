function ProductCard({ product, addToCart }) {
    return (
        <div className="product-card">
            <h3>{product.name}</h3>
            {product.description && <p>{product.description}</p>}
            <p className="price">{product.price} грн</p>
            <button onClick={() => addToCart(product)}>Додати в кошик</button>
        </div>
    );
}

export default ProductCard;