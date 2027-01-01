import { useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Nav from "../../components/nav/nav";
import Footer from "../../components/Footer/Footer";
import ProductCard from "../../components/ProductCard/ProductCard";
import useSavedIds from "../../hooks/useSavedIds";
import { getLoggedInUser } from "../../lib/auth";
import { getAllListings } from "../../lib/listings";
import "./Account.css";

function Account() {
    const location = useLocation();
    const user = getLoggedInUser();
    const [notice] = useState(location.state?.notice || "");
    const { savedIds, toggleSaved } = useSavedIds();
    const allListings = useMemo(() => getAllListings(), []);

    if (!user) return null;

    const sellingListings = allListings
        .filter((listing) => listing.sellerUid === user.uid)
        .sort((first, second) => second.postedAt - first.postedAt);
    const savedListings = allListings.filter((listing) => savedIds.has(String(listing.id)));
    const samplePurchases = allListings.filter(
        (listing) => String(listing.id) === "1" || String(listing.id) === "3"
    );

    const initials = (user.name || "Student")
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part.charAt(0).toUpperCase())
        .join("");

    return (
        <div className="app-page">
            <Nav />

            <main className="app-main">
                <div className="container account-page">
                    {notice && (
                        <div className="alert alert--success account-notice" role="status">
                            {notice}
                        </div>
                    )}

                    <header className="account-profile">
                        <div className="account-profile__identity">
                            <span className="account-profile__avatar" aria-hidden="true">
                                {initials || "S"}
                            </span>
                            <div>
                                <span className="eyebrow">Your Spot account</span>
                                <h1>{user.name}</h1>
                                <p>College UID: {user.uid}</p>
                            </div>
                        </div>

                        <Link to="/edit-profile" className="btn btn-secondary">
                            Edit profile
                        </Link>
                    </header>

                    <dl className="account-stats">
                        <div>
                            <dt>Live listings</dt>
                            <dd>{sellingListings.length}</dd>
                        </div>
                        <div>
                            <dt>Saved items</dt>
                            <dd>{savedListings.length}</dd>
                        </div>
                        <div>
                            <dt>Account type</dt>
                            <dd>Student</dd>
                        </div>
                    </dl>

                    <section className="account-section" aria-labelledby="selling-heading">
                        <div className="section-heading">
                            <div className="section-heading__copy">
                                <span className="eyebrow">Your listings</span>
                                <h2 id="selling-heading" className="section-title">
                                    Selling history
                                </h2>
                                <p className="section-subtitle">
                                    Items you have listed from this browser.
                                </p>
                            </div>
                            <Link to="/sell" className="btn btn-accent section-heading__action">
                                + Sell an item
                            </Link>
                        </div>

                        {sellingListings.length > 0 ? (
                            <div className="listing-grid">
                                {sellingListings.map((product) => (
                                    <ProductCard
                                        key={product.id}
                                        product={product}
                                        showSave={false}
                                    />
                                ))}
                            </div>
                        ) : (
                            <div className="empty-state">
                                <h3>You haven&apos;t listed anything yet</h3>
                                <p>
                                    Turn something you no longer need into a new find for another
                                    student.
                                </p>
                                <Link to="/sell" className="btn btn-primary">
                                    Create your first listing
                                </Link>
                            </div>
                        )}
                    </section>

                    <section className="account-section" aria-labelledby="saved-heading">
                        <div className="section-heading">
                            <div className="section-heading__copy">
                                <span className="eyebrow">Shortlist</span>
                                <h2 id="saved-heading" className="section-title">
                                    Saved items
                                </h2>
                                <p className="section-subtitle">
                                    Listings you&apos;ve saved on this device.
                                </p>
                            </div>
                        </div>

                        {savedListings.length > 0 ? (
                            <div className="listing-grid">
                                {savedListings.map((product) => (
                                    <ProductCard
                                        key={product.id}
                                        product={product}
                                        saved
                                        onToggleSaved={toggleSaved}
                                    />
                                ))}
                            </div>
                        ) : (
                            <div className="empty-state">
                                <h3>Nothing saved yet</h3>
                                <p>Tap the heart on a listing to keep it here for later.</p>
                                <Link to="/buy" className="btn btn-secondary">
                                    Browse listings
                                </Link>
                            </div>
                        )}
                    </section>

                    <section className="account-section" aria-labelledby="purchase-heading">
                        <div className="section-heading">
                            <div className="section-heading__copy">
                                <span className="eyebrow">Demo data</span>
                                <h2 id="purchase-heading" className="section-title">
                                    Purchase history
                                </h2>
                                <p className="section-subtitle">
                                    Sample purchases shown to demonstrate the account layout.
                                </p>
                            </div>
                        </div>

                        <div className="listing-grid">
                            {samplePurchases.map((product) => (
                                <ProductCard key={product.id} product={product} showSave={false} />
                            ))}
                        </div>
                    </section>
                </div>
            </main>

            <Footer />
        </div>
    );
}

export default Account;
