import { Link } from "react-router-dom";
import { CATEGORIES } from "../../data/catalog";
import "./Footer.css";

function Footer() {
    return (
        <footer className="site-footer">
            <div className="container site-footer__inner">
                <div className="site-footer__brand">
                    <Link to="/home" className="site-footer__logo">
                        <img src="/images/logo.jpg" alt="" />
                        <span>
                            <strong>Spot.</strong>
                            <small>Rajagiri Marketplace</small>
                        </span>
                    </Link>
                    <p>A student-only marketplace for buying, selling, and rehoming useful things on campus.</p>
                </div>

                <div className="site-footer__column">
                    <h2>Explore</h2>
                    <Link to="/home">Home</Link>
                    <Link to="/buy">Browse listings</Link>
                    <Link to="/sell">Sell an item</Link>
                </div>

                <div className="site-footer__column site-footer__categories">
                    <h2>Categories</h2>
                    <div>
                        {CATEGORIES.map((category) => (
                            <Link
                                key={category}
                                to={`/buy?category=${encodeURIComponent(category)}`}
                            >
                                {category}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>

            <div className="container site-footer__bottom">
                <span>Spot / Rajagiri Marketplace</span>
                <span>Student prototype · For the Rajagiri community</span>
            </div>
        </footer>
    );
}

export default Footer;
