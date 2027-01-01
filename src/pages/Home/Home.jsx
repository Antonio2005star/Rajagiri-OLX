import { useMemo } from "react";
import { Link } from "react-router-dom";
import Nav from "../../components/nav/nav";
import Footer from "../../components/Footer/Footer";
import ProductCard from "../../components/ProductCard/ProductCard";
import useSavedIds from "../../hooks/useSavedIds";
import { CATEGORIES } from "../../data/catalog";
import { getAllListings } from "../../lib/listings";
import "./Home.css";

function Home() {
    const { savedIds, toggleSaved } = useSavedIds();

    const allListings = useMemo(() => getAllListings(), []);
    const latestListings = useMemo(
        () =>
            [...allListings]
                .sort((first, second) => second.postedAt - first.postedAt)
                .slice(0, 6),
        [allListings]
    );

    const categoryCounts = useMemo(() => {
        return allListings.reduce((counts, listing) => {
            counts[listing.category] = (counts[listing.category] || 0) + 1;
            return counts;
        }, {});
    }, [allListings]);

    return (
        <div className="app-page">
            <Nav />

            <main className="app-main">
                <section className="home-hero">
                    <div className="container home-hero__inner">
                        <div className="home-hero__copy">
                            <span className="home-hero__kicker">
                                <span aria-hidden="true" />
                                Rajagiri student marketplace
                            </span>
                            <h1>
                                Buy and sell within <em>Rajagiri.</em>
                            </h1>
                            <p>
                                Find pre-loved books, electronics, hostel essentials, and more
                                from fellow students — right here on campus.
                            </p>

                            <div className="home-hero__actions">
                                <Link to="/buy" className="btn btn-accent btn-lg">
                                    Browse marketplace
                                </Link>
                                <Link to="/sell" className="home-hero__secondary">
                                    Sell an item
                                </Link>
                            </div>

                            <dl className="home-stats">
                                <div>
                                    <dt>Live listings</dt>
                                    <dd>{allListings.length}</dd>
                                </div>
                                <div>
                                    <dt>Categories</dt>
                                    <dd>{CATEGORIES.length}</dd>
                                </div>
                                <div>
                                    <dt>Community</dt>
                                    <dd>Rajagiri</dd>
                                </div>
                            </dl>
                        </div>

                        <aside className="home-categories" aria-label="Browse by category">
                            <div className="home-categories__head">
                                <span>Browse by category</span>
                                <Link to="/buy">View all</Link>
                            </div>

                            <div className="home-categories__grid">
                                {CATEGORIES.map((category) => (
                                    <Link
                                        key={category}
                                        to={`/buy?category=${encodeURIComponent(category)}`}
                                        className="home-category-card"
                                    >
                                        <span className="home-category-card__mark" aria-hidden="true">
                                            {category.charAt(0)}
                                        </span>
                                        <span>
                                            <strong>{category}</strong>
                                            <small>
                                                {categoryCounts[category] || 0}{" "}
                                                {categoryCounts[category] === 1 ? "listing" : "listings"}
                                            </small>
                                        </span>
                                    </Link>
                                ))}
                            </div>
                        </aside>
                    </div>
                </section>

                <section className="container home-section">
                    <div className="section-heading">
                        <div className="section-heading__copy">
                            <span className="eyebrow">Fresh on Spot</span>
                            <h2 className="section-title">Latest listings</h2>
                            <p className="section-subtitle">
                                Recently added items from the Rajagiri community.
                            </p>
                        </div>
                        <Link to="/buy" className="btn btn-secondary section-heading__action">
                            View all listings
                        </Link>
                    </div>

                    <div className="listing-grid">
                        {latestListings.map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                saved={savedIds.has(String(product.id))}
                                onToggleSaved={toggleSaved}
                            />
                        ))}
                    </div>
                </section>

                <section className="container home-sell-band">
                    <div>
                        <span className="eyebrow">Clear some space</span>
                        <h2>Got something you no longer need?</h2>
                        <p>List it on Spot and pass it on to another student.</p>
                    </div>
                    <Link to="/sell" className="btn btn-primary btn-lg">
                        Sell an item
                    </Link>
                </section>
            </main>

            <Footer />
        </div>
    );
}

export default Home;
