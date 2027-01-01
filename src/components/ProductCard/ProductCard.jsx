import { Link } from "react-router-dom";
import { PLACEHOLDER_IMAGE, formatPosted } from "../../lib/listings";
import "./ProductCard.css";

function LocationIcon() {
    return (
        <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" focusable="false">
            <path
                fill="currentColor"
                d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z"
            />
        </svg>
    );
}

function ProductCard({ product, saved = false, onToggleSaved, showSave = true }) {
    const productPath = `/product/${product.id}`;
    const price = Number(product.price).toLocaleString("en-IN");

    const handleImageError = (event) => {
        event.currentTarget.onerror = null;
        event.currentTarget.src = PLACEHOLDER_IMAGE;
    };

    return (
        <article className="listing-card">
            <div className="listing-card__media">
                <Link to={productPath} className="listing-card__image-link" aria-label={`View ${product.name}`}>
                    <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        onError={handleImageError}
                    />
                </Link>

                <span className="listing-card__condition">{product.condition}</span>

                {showSave && (
                    <button
                        type="button"
                        className={`listing-card__save ${saved ? "is-saved" : ""}`}
                        onClick={() => onToggleSaved?.(product.id)}
                        aria-pressed={saved}
                        aria-label={saved ? `Remove ${product.name} from saved items` : `Save ${product.name}`}
                        title={saved ? "Remove from saved" : "Save listing"}
                    >
                        <span aria-hidden="true">{saved ? "♥" : "♡"}</span>
                    </button>
                )}
            </div>

            <div className="listing-card__body">
                <div className="listing-card__meta">
                    <span>{product.category}</span>
                    {product.verified && <span className="listing-card__verified">Verified</span>}
                </div>

                <h3 className="listing-card__title">
                    <Link to={productPath}>{product.name}</Link>
                </h3>

                <p className="listing-card__location">
                    <LocationIcon />
                    <span>{product.location}</span>
                </p>

                <div className="listing-card__footer">
                    <strong>₹{price}</strong>
                    <span>{formatPosted(product.postedAt)}</span>
                </div>
            </div>
        </article>
    );
}

export default ProductCard;
