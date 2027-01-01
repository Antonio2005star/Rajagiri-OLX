import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import Nav from "../../components/nav/nav";
import Footer from "../../components/Footer/Footer";
import useSavedIds from "../../hooks/useSavedIds";
import { getLoggedInUser } from "../../lib/auth";
import {
    PLACEHOLDER_IMAGE,
    formatPosted,
    getListingById
} from "../../lib/listings";
import "./Product.css";

function Product() {
    const { id } = useParams();
    const product = useMemo(() => getListingById(id), [id]);
    const { savedIds, toggleSaved } = useSavedIds();

    const user = getLoggedInUser();
    const saved = product ? savedIds.has(String(product.id)) : false;
    const isOwnListing = Boolean(user && product?.sellerUid === user.uid);

    const handleImageError = (event) => {
        event.currentTarget.onerror = null;
        event.currentTarget.src = PLACEHOLDER_IMAGE;
    };

    if (!product) {
        return (
            <div className="app-page">
                <Nav />
                <main className="app-main product-missing">
                    <div className="narrow-container empty-state">
                        <h1>Product not found</h1>
                        <p>
                            This listing may have been removed, or the link does not match an
                            item on Spot.
                        </p>
                        <Link to="/buy" className="btn btn-primary">
                            Back to marketplace
                        </Link>
                    </div>
                </main>
                <Footer />
            </div>
        );
    }

    return (
        <div className="app-page">
            <Nav />

            <main className="app-main product-page">
                <div className="container">
                    <nav className="product-breadcrumb" aria-label="Breadcrumb">
                        <Link to="/buy">Marketplace</Link>
                        <span aria-hidden="true">/</span>
                        <Link to={`/buy?category=${encodeURIComponent(product.category)}`}>
                            {product.category}
                        </Link>
                        <span aria-hidden="true">/</span>
                        <span aria-current="page">{product.name}</span>
                    </nav>

                    <div className="product-layout">
                        <div className="product-media">
                            <img
                                src={product.image}
                                alt={product.name}
                                onError={handleImageError}
                            />
                        </div>

                        <div className="product-info">
                            <div className="product-info__top">
                                <div className="product-badges">
                                    <span className="badge badge--brand">{product.category}</span>
                                    <span className="badge">{product.condition}</span>
                                    {product.verified && (
                                        <span className="badge badge--success">Verified listing</span>
                                    )}
                                    {product.isLocal && (
                                        <span className="badge badge--warning">Your new listing</span>
                                    )}
                                </div>

                                <button
                                    type="button"
                                    className={`product-save ${saved ? "is-saved" : ""}`}
                                    onClick={() => toggleSaved(product.id)}
                                    aria-pressed={saved}
                                    aria-label={saved ? "Remove from saved items" : "Save listing"}
                                >
                                    <span aria-hidden="true">{saved ? "♥" : "♡"}</span>
                                    {saved ? "Saved" : "Save"}
                                </button>
                            </div>

                            <h1>{product.name}</h1>
                            <p className="product-price">
                                ₹{Number(product.price).toLocaleString("en-IN")}
                            </p>

                            <dl className="product-facts">
                                <div>
                                    <dt>Location</dt>
                                    <dd>{product.location}</dd>
                                </div>
                                <div>
                                    <dt>Posted</dt>
                                    <dd>{formatPosted(product.postedAt)}</dd>
                                </div>
                                <div>
                                    <dt>Condition</dt>
                                    <dd>{product.condition}</dd>
                                </div>
                            </dl>

                            <div className="product-seller">
                                <span className="product-seller__avatar" aria-hidden="true">
                                    {(product.seller || "S").charAt(0).toUpperCase()}
                                </span>
                                <div>
                                    <span>Seller</span>
                                    <strong>{product.seller}</strong>
                                </div>
                            </div>

                            <div className="product-actions">
                                {isOwnListing ? (
                                    <div className="alert alert--info product-own-note">
                                        This is your listing. Chat is available on items listed by
                                        other sellers.
                                    </div>
                                ) : (
                                    <Link
                                        to={`/chat/${product.id}`}
                                        className="btn btn-primary btn-lg product-chat-btn"
                                    >
                                        Chat with seller
                                    </Link>
                                )}

                                <button
                                    type="button"
                                    className="btn btn-secondary btn-lg"
                                    onClick={() => toggleSaved(product.id)}
                                    aria-pressed={saved}
                                >
                                    {saved ? "♥ Saved" : "♡ Save listing"}
                                </button>
                            </div>

                            <section className="product-description" aria-labelledby="description-heading">
                                <h2 id="description-heading">Description</h2>
                                <p>
                                    {product.description ||
                                        "The seller has not added a description for this item yet. Use chat to ask about its condition, accessories, or pickup details."}
                                </p>
                            </section>

                            <Link to="/buy" className="back-link product-back">
                                ← Back to marketplace
                            </Link>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}

export default Product;
