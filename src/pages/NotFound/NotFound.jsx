import { Link } from "react-router-dom";
import Nav from "../../components/nav/nav";
import Footer from "../../components/Footer/Footer";

function NotFound() {
    return (
        <div className="app-page">
            <Nav />

            <main className="app-main">
                <div className="narrow-container not-found">
                    <span className="eyebrow">404 · Page not found</span>
                    <h1>This page has moved on.</h1>
                    <p>
                        The address you opened does not match a page on Spot. Head back to the
                        marketplace to keep browsing.
                    </p>
                    <div className="not-found__actions">
                        <Link to="/buy" className="btn btn-primary">
                            Browse listings
                        </Link>
                        <Link to="/home" className="btn btn-secondary">
                            Go to Home
                        </Link>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}

export default NotFound;
