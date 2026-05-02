import { Link } from "react-router-dom";

function Header({ cartCount }) {
    return (
        <header className="header">
            <div>
                <h1>Інтернет-магазин</h1>
                <p className="subtitle">Single Page Application на React</p>
            </div>

            <nav className="nav">
                <Link to="/">Головна</Link>
                <Link to="/cart">Кошик ({cartCount})</Link>
                <Link to="/about">Про нас</Link>
            </nav>
        </header>
    );
}

export default Header;