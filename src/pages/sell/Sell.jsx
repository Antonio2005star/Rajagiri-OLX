import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Nav from "../../components/nav/nav";
import Footer from "../../components/Footer/Footer";
import { CATEGORIES, CONDITIONS } from "../../data/catalog";
import { getLoggedInUser } from "../../lib/auth";
import { createLocalListing } from "../../lib/listings";
import { prepareImageFile } from "../../lib/image";
import "./Sell.css";

function Sell() {
    const navigate = useNavigate();
    const user = getLoggedInUser();

    const [productName, setProductName] = useState("");
    const [category, setCategory] = useState("Electronics");
    const [price, setPrice] = useState("");
    const [condition, setCondition] = useState("Used");
    const [location, setLocation] = useState("");
    const [description, setDescription] = useState("");
    const [image, setImage] = useState(null);
    const [imageBusy, setImageBusy] = useState(false);
    const [errors, setErrors] = useState({});
    const [feedback, setFeedback] = useState(null);

    const handleImageChange = async (event) => {
        const input = event.target;
        const file = input.files?.[0];

        if (!file) return;

        setImageBusy(true);
        setFeedback(null);

        try {
            const dataUrl = await prepareImageFile(file);
            setImage({ dataUrl, name: file.name });
            setErrors((previous) => ({ ...previous, image: "" }));
        } catch (error) {
            input.value = "";
            setFeedback({ type: "error", message: error.message });
        } finally {
            setImageBusy(false);
        }
    };

    const removeImage = () => {
        setImage(null);
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        const nextErrors = {};
        const numericPrice = Number(price);

        if (productName.trim().length < 3) {
            nextErrors.productName = "Use at least 3 characters for the product name.";
        }
        if (!price || !Number.isFinite(numericPrice) || numericPrice <= 0) {
            nextErrors.price = "Enter a price greater than ₹0.";
        } else if (numericPrice > 1000000) {
            nextErrors.price = "Enter a price below ₹10,00,000.";
        }
        if (!location.trim()) {
            nextErrors.location = "Add a campus location so buyers know where to meet.";
        }
        if (description.length > 1000) {
            nextErrors.description = "Keep the description under 1000 characters.";
        }

        if (Object.keys(nextErrors).length > 0) {
            setErrors(nextErrors);
            setFeedback({ type: "error", message: "Please fix the highlighted fields." });
            return;
        }

        const result = createLocalListing(
            {
                name: productName,
                category,
                price: numericPrice,
                condition,
                location,
                description,
                image: image?.dataUrl
            },
            user
        );

        if (!result.ok) {
            setFeedback({ type: "error", message: result.error });
            return;
        }

        navigate("/account", {
            replace: true,
            state: { notice: `“${result.listing.name}” is now listed on Spot.` }
        });
    };

    return (
        <div className="app-page">
            <Nav />

            <main className="app-main">
                <div className="container sell-page">
                    <header className="page-heading sell-heading">
                        <span className="eyebrow">Sell on Spot</span>
                        <h1>List an item</h1>
                        <p>
                            Add a few details and put your item in front of fellow Rajagiri
                            students.
                        </p>
                    </header>

                    <div className="sell-layout">
                        <form className="sell-form" onSubmit={handleSubmit} noValidate>
                            <div className="sell-form__section">
                                <h2>Item details</h2>

                                <div className="field">
                                    <label className="field-label" htmlFor="sell-name">
                                        Product name
                                    </label>
                                    <input
                                        id="sell-name"
                                        className="input"
                                        type="text"
                                        placeholder="Example: Study table with drawers"
                                        value={productName}
                                        maxLength={80}
                                        aria-invalid={Boolean(errors.productName)}
                                        onChange={(event) => {
                                            setProductName(event.target.value);
                                            if (errors.productName) {
                                                setErrors((previous) => ({
                                                    ...previous,
                                                    productName: ""
                                                }));
                                            }
                                        }}
                                        required
                                    />
                                    {errors.productName && (
                                        <span className="field-error">{errors.productName}</span>
                                    )}
                                </div>

                                <div className="field-row">
                                    <div className="field">
                                        <label className="field-label" htmlFor="sell-category">
                                            Category
                                        </label>
                                        <select
                                            id="sell-category"
                                            className="select"
                                            value={category}
                                            onChange={(event) => setCategory(event.target.value)}
                                        >
                                            {CATEGORIES.map((item) => (
                                                <option key={item}>{item}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div className="field">
                                        <label className="field-label" htmlFor="sell-condition">
                                            Condition
                                        </label>
                                        <select
                                            id="sell-condition"
                                            className="select"
                                            value={condition}
                                            onChange={(event) => setCondition(event.target.value)}
                                        >
                                            {CONDITIONS.map((item) => (
                                                <option key={item}>{item}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div className="field-row">
                                    <div className="field">
                                        <label className="field-label" htmlFor="sell-price">
                                            Price (₹)
                                        </label>
                                        <input
                                            id="sell-price"
                                            className="input"
                                            type="number"
                                            min="1"
                                            step="1"
                                            inputMode="numeric"
                                            placeholder="Enter price"
                                            value={price}
                                            aria-invalid={Boolean(errors.price)}
                                            onChange={(event) => {
                                                setPrice(event.target.value);
                                                if (errors.price) {
                                                    setErrors((previous) => ({
                                                        ...previous,
                                                        price: ""
                                                    }));
                                                }
                                            }}
                                            required
                                        />
                                        {errors.price && (
                                            <span className="field-error">{errors.price}</span>
                                        )}
                                    </div>

                                    <div className="field">
                                        <label className="field-label" htmlFor="sell-location">
                                            Pickup location
                                        </label>
                                        <input
                                            id="sell-location"
                                            className="input"
                                            type="text"
                                            placeholder="Example: Boys Hostel"
                                            value={location}
                                            maxLength={60}
                                            aria-invalid={Boolean(errors.location)}
                                            onChange={(event) => {
                                                setLocation(event.target.value);
                                                if (errors.location) {
                                                    setErrors((previous) => ({
                                                        ...previous,
                                                        location: ""
                                                    }));
                                                }
                                            }}
                                            required
                                        />
                                        {errors.location && (
                                            <span className="field-error">{errors.location}</span>
                                        )}
                                    </div>
                                </div>

                                <div className="field">
                                    <label className="field-label" htmlFor="sell-description">
                                        Description <span className="sell-optional">(optional)</span>
                                    </label>
                                    <textarea
                                        id="sell-description"
                                        className="textarea"
                                        placeholder="Mention age, wear, included accessories, or anything a buyer should know."
                                        value={description}
                                        maxLength={1000}
                                        aria-invalid={Boolean(errors.description)}
                                        onChange={(event) => {
                                            setDescription(event.target.value);
                                            if (errors.description) {
                                                setErrors((previous) => ({
                                                    ...previous,
                                                    description: ""
                                                }));
                                            }
                                        }}
                                    />
                                    <span className="field-hint">
                                        {description.length}/1000 characters
                                    </span>
                                    {errors.description && (
                                        <span className="field-error">{errors.description}</span>
                                    )}
                                </div>
                            </div>

                            <div className="sell-form__section">
                                <h2>Photo</h2>
                                <p className="field-hint sell-photo-hint">
                                    A clear photo helps buyers decide faster. JPG, PNG, or WEBP up
                                    to 8 MB.
                                </p>

                                {image ? (
                                    <div className="sell-image-preview">
                                        <img src={image.dataUrl} alt="Selected product preview" />
                                        <div>
                                            <span>{image.name}</span>
                                            <button
                                                type="button"
                                                className="btn btn-secondary btn-sm"
                                                onClick={removeImage}
                                            >
                                                Remove photo
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <label className="sell-upload" htmlFor="sell-image">
                                        <input
                                            id="sell-image"
                                            className="sr-only"
                                            type="file"
                                            accept="image/jpeg,image/png,image/webp"
                                            onChange={handleImageChange}
                                            disabled={imageBusy}
                                        />
                                        <strong>{imageBusy ? "Preparing photo…" : "Choose a photo"}</strong>
                                        <span>
                                            {imageBusy
                                                ? "Optimising the image for this browser."
                                                : "You can publish without one too."}
                                        </span>
                                    </label>
                                )}
                            </div>

                            {feedback && (
                                <div className={`alert alert--${feedback.type}`} role="alert">
                                    {feedback.message}
                                </div>
                            )}

                            <div className="sell-actions">
                                <Link to="/account" className="btn btn-secondary btn-lg">
                                    Cancel
                                </Link>
                                <button
                                    type="submit"
                                    className="btn btn-primary btn-lg"
                                    disabled={imageBusy}
                                >
                                    Publish listing
                                </button>
                            </div>
                        </form>

                        <aside className="sell-tips" aria-label="Tips for selling">
                            <span className="eyebrow">Before you publish</span>
                            <h2>A listing buyers can trust</h2>

                            <ul>
                                <li>
                                    <strong>Use a clear title.</strong>
                                    <span>Say what the item is, not just that it is for sale.</span>
                                </li>
                                <li>
                                    <strong>Be honest about condition.</strong>
                                    <span>Mention scratches, missing parts, or wear.</span>
                                </li>
                                <li>
                                    <strong>Set a student-friendly price.</strong>
                                    <span>Check similar listings before deciding.</span>
                                </li>
                                <li>
                                    <strong>Choose a convenient pickup spot.</strong>
                                    <span>A campus block or hostel is easier to find.</span>
                                </li>
                            </ul>
                        </aside>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}

export default Sell;
