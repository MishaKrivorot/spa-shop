import { useState } from "react";
import ProductCard from "./ProductCard";

function ProductList({ products, addToCart }) {
    const [visibleCount, setVisibleCount] = useState(6);

    const loadMore = () => {
        setVisibleCount((prev) => prev + 3);
    };

    const visibleProducts = products.slice(0, visibleCount);

    return (
        <section>
            <h2 className="section-title">Список товарів</h2>

            <div className="product-list">
                {visibleProducts.map((product) => (
                    <ProductCard
                        key={product.id}
                        product={product}
                        addToCart={addToCart}
                    />
                ))}
            </div>

            {visibleCount < products.length && (
                <div className="load-more">
                    <button onClick={loadMore}>Завантажити ще</button>
                </div>
            )}
        </section>
    );
}

export default ProductList;