import ProductList from "../components/ProductList";
import products from "../data/products";

function HomePage({ addToCart }) {
    return (
        <div>
            <ProductList products={products} addToCart={addToCart} />
        </div>
    );
}

export default HomePage;