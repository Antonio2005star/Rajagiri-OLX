import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import Nav from "../../components/nav/nav";
import Footer from "../../components/Footer/Footer";
import ProductCard from "../../components/ProductCard/ProductCard";
import useSavedIds from "../../hooks/useSavedIds";
import {
    CATEGORIES,
    CONDITIONS,
    DEFAULT_CATEGORY,
    DEFAULT_CONDITION,
    DEFAULT_SORT,
    PRICE_PRESETS,
    SORT_OPTIONS
} from "../../data/catalog";
import { getAllListings } from "../../lib/listings";
import "./Buy.css";

const PAGE_SIZE = 8;

function Buy() {
    const [searchParams, setSearchParams] = useSearchParams();
    const { savedIds, toggleSaved } = useSavedIds();

    const query = searchParams.get("q") || "";
    const requestedCategory = searchParams.get("category") || DEFAULT_CATEGORY;
    const requestedCondition = searchParams.get("condition") || DEFAULT_CONDITION;
    const requestedSort = searchParams.get("sort") || DEFAULT_SORT;
    const requestedPrice = searchParams.get("maxPrice") || "";

    const category = CATEGORIES.includes(requestedCategory) ? requestedCategory : DEFAULT_CATEGORY;
    const condition = CONDITIONS.includes(requestedCondition) ? requestedCondition : DEFAULT_CONDITION;
    const sortBy = SORT_OPTIONS.includes(requestedSort) ? requestedSort : DEFAULT_SORT;
    const maxPrice =
        requestedPrice !== "" &&
        Number.isFinite(Number(requestedPrice)) &&
        Number(requestedPrice) >= 0
            ? requestedPrice
            : "";
    const verifiedOnly = searchParams.get("verified") === "1";

    const parsedPage = Number.parseInt(searchParams.get("page") || "1", 10);
    const page = Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : 1;

    const allListings = useMemo(() => getAllListings(), []);

    const setFilter = (key, value) => {
        const next = new URLSearchParams(searchParams);

        if (value === "" || value === null || value === undefined) next.delete(key);
        else next.set(key, value);

        next.delete("page");
        setSearchParams(next, { replace: true });
    };

    const setPage = (nextPage) => {
        const next = new URLSearchParams(searchParams);

        if (nextPage <= 1) next.delete("page");
        else next.set("page", String(nextPage));

        setSearchParams(next);
    };

    const resetFilters = () => {
        setSearchParams({}, { replace: true });
    };

    const filteredListings = useMemo(() => {
        const term = query.trim().toLowerCase();
        const priceLimit = maxPrice === "" ? null : Number(maxPrice);

        return allListings
            .filter((product) => {
                const categoryMatch =
                    category === DEFAULT_CATEGORY || product.category === category;
                const conditionMatch =
                    condition === DEFAULT_CONDITION || product.condition === condition;
                const priceMatch = priceLimit === null || Number(product.price) <= priceLimit;
                const verifiedMatch = !verifiedOnly || product.verified;
                const queryMatch =
                    !term ||
                    [
                        product.name,
                        product.category,
                        product.condition,
                        product.seller,
                        product.location,
                        product.description
                    ]
                        .filter(Boolean)
                        .join(" ")
                        .toLowerCase()
                        .includes(term);

                return (
                    categoryMatch &&
                    conditionMatch &&
                    priceMatch &&
                    verifiedMatch &&
                    queryMatch
                );
            })
            .sort((first, second) => {
                if (sortBy === "Price: Low to High") {
                    return first.price - second.price || second.postedAt - first.postedAt;
                }
                if (sortBy === "Price: High to Low") {
                    return second.price - first.price || second.postedAt - first.postedAt;
                }
                return second.postedAt - first.postedAt;
            });
    }, [allListings, category, condition, maxPrice, query, sortBy, verifiedOnly]);

    const totalPages = Math.max(1, Math.ceil(filteredListings.length / PAGE_SIZE));
    const safePage = Math.min(page, totalPages);
    const startIndex = (safePage - 1) * PAGE_SIZE;
    const pageListings = filteredListings.slice(startIndex, startIndex + PAGE_SIZE);

    const activeFilters = [];

    if (query.trim()) {
        activeFilters.push({
            key: "q",
            label: `Search: “${query.trim()}”`,
            clear: () => setFilter("q", "")
        });
    }
    if (category !== DEFAULT_CATEGORY) {
        activeFilters.push({
            key: "category",
            label: category,
            clear: () => setFilter("category", "")
        });
    }
    if (condition !== DEFAULT_CONDITION) {
        activeFilters.push({
            key: "condition",
            label: condition,
            clear: () => setFilter("condition", "")
        });
    }
    if (maxPrice !== "") {
        activeFilters.push({
            key: "maxPrice",
            label: `Under ₹${Number(maxPrice).toLocaleString("en-IN")}`,
            clear: () => setFilter("maxPrice", "")
        });
    }
    if (verifiedOnly) {
        activeFilters.push({
            key: "verified",
            label: "Verified only",
            clear: () => setFilter("verified", "")
        });
    }

    const hasFilters = activeFilters.length > 0 || sortBy !== DEFAULT_SORT;

    return (
        <div className="app-page">
            <Nav />

            <main className="app-main">
                <div className="container buy-page">
                    <header className="page-heading buy-heading">
                        <span className="eyebrow">Rajagiri Marketplace</span>
                        <h1>Browse listings</h1>
                        <p>
                            Search the campus catalogue, compare prices, and find what you need.
                        </p>
                    </header>

                    <div className="buy-layout">
                        <aside className="buy-filters" aria-label="Filter listings">
                            <div className="buy-filters__head">
                                <h2>Filters</h2>
                                <button
                                    type="button"
                                    className="buy-reset"
                                    onClick={resetFilters}
                                    disabled={!hasFilters}
                                >
                                    Reset
                                </button>
                            </div>

                            <div className="field">
                                <label className="field-label" htmlFor="filter-search">
                                    Search
                                </label>
                                <input
                                    id="filter-search"
                                    className="input"
                                    type="search"
                                    placeholder="Books, cycles, hostel..."
                                    value={query}
                                    onChange={(event) => setFilter("q", event.target.value)}
                                />
                            </div>

                            <div className="field">
                                <label className="field-label" htmlFor="filter-category">
                                    Category
                                </label>
                                <select
                                    id="filter-category"
                                    className="select"
                                    value={category}
                                    onChange={(event) =>
                                        setFilter(
                                            "category",
                                            event.target.value === DEFAULT_CATEGORY
                                                ? ""
                                                : event.target.value
                                        )
                                    }
                                >
                                    <option>{DEFAULT_CATEGORY}</option>
                                    {CATEGORIES.map((item) => (
                                        <option key={item}>{item}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="field">
                                <label className="field-label" htmlFor="filter-condition">
                                    Condition
                                </label>
                                <select
                                    id="filter-condition"
                                    className="select"
                                    value={condition}
                                    onChange={(event) =>
                                        setFilter(
                                            "condition",
                                            event.target.value === DEFAULT_CONDITION
                                                ? ""
                                                : event.target.value
                                        )
                                    }
                                >
                                    <option>{DEFAULT_CONDITION}</option>
                                    {CONDITIONS.map((item) => (
                                        <option key={item}>{item}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="field">
                                <label className="field-label" htmlFor="filter-price">
                                    Maximum price (₹)
                                </label>
                                <input
                                    id="filter-price"
                                    className="input"
                                    type="number"
                                    min="0"
                                    inputMode="numeric"
                                    placeholder="Any price"
                                    value={maxPrice}
                                    onChange={(event) => setFilter("maxPrice", event.target.value)}
                                />
                                <div className="buy-presets">
                                    {PRICE_PRESETS.map((preset) => (
                                        <button
                                            key={preset.value}
                                            type="button"
                                            className={
                                                maxPrice === String(preset.value) ? "is-active" : ""
                                            }
                                            onClick={() =>
                                                setFilter(
                                                    "maxPrice",
                                                    maxPrice === String(preset.value)
                                                        ? ""
                                                        : String(preset.value)
                                                )
                                            }
                                        >
                                            {preset.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="field">
                                <label className="field-label" htmlFor="filter-sort">
                                    Sort by
                                </label>
                                <select
                                    id="filter-sort"
                                    className="select"
                                    value={sortBy}
                                    onChange={(event) =>
                                        setFilter(
                                            "sort",
                                            event.target.value === DEFAULT_SORT
                                                ? ""
                                                : event.target.value
                                        )
                                    }
                                >
                                    {SORT_OPTIONS.map((option) => (
                                        <option key={option}>{option}</option>
                                    ))}
                                </select>
                            </div>

                            <label className="checkbox-row buy-verified">
                                <input
                                    type="checkbox"
                                    checked={verifiedOnly}
                                    onChange={(event) =>
                                        setFilter("verified", event.target.checked ? "1" : "")
                                    }
                                />
                                <span>Verified listings only</span>
                            </label>
                        </aside>

                        <section className="buy-results" aria-label="Listings">
                            <div className="buy-results__head">
                                <div>
                                    <h2>{category === DEFAULT_CATEGORY ? "All listings" : category}</h2>
                                    <p>
                                        {filteredListings.length}{" "}
                                        {filteredListings.length === 1 ? "listing" : "listings"} found
                                    </p>
                                </div>
                            </div>

                            {activeFilters.length > 0 && (
                                <div className="buy-active-filters" aria-label="Active filters">
                                    <span>Active filters</span>
                                    <div>
                                        {activeFilters.map((filter) => (
                                            <button
                                                key={filter.key}
                                                type="button"
                                                className="buy-filter-chip"
                                                onClick={filter.clear}
                                                aria-label={`Remove filter: ${filter.label}`}
                                            >
                                                {filter.label}
                                                <span aria-hidden="true">×</span>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {pageListings.length > 0 ? (
                                <>
                                    <div className="listing-grid">
                                        {pageListings.map((product) => (
                                            <ProductCard
                                                key={product.id}
                                                product={product}
                                                saved={savedIds.has(String(product.id))}
                                                onToggleSaved={toggleSaved}
                                            />
                                        ))}
                                    </div>

                                    <div className="buy-pagination">
                                        <span>
                                            Showing {startIndex + 1}–
                                            {Math.min(startIndex + PAGE_SIZE, filteredListings.length)} of{" "}
                                            {filteredListings.length} listings
                                        </span>

                                        <div className="buy-pagination__buttons">
                                            <button
                                                type="button"
                                                onClick={() => setPage(safePage - 1)}
                                                disabled={safePage <= 1}
                                            >
                                                Previous
                                            </button>

                                            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                                                (number) => (
                                                    <button
                                                        key={number}
                                                        type="button"
                                                        className={number === safePage ? "is-active" : ""}
                                                        aria-current={number === safePage ? "page" : undefined}
                                                        onClick={() => setPage(number)}
                                                    >
                                                        {number}
                                                    </button>
                                                )
                                            )}

                                            <button
                                                type="button"
                                                onClick={() => setPage(safePage + 1)}
                                                disabled={safePage >= totalPages}
                                            >
                                                Next
                                            </button>
                                        </div>
                                    </div>
                                </>
                            ) : (
                                <div className="empty-state buy-empty">
                                    <h2>No listings match these filters</h2>
                                    <p>
                                        Try a different search term, widen your price range, or clear
                                        the filters to see everything again.
                                    </p>
                                    <button
                                        type="button"
                                        className="btn btn-primary"
                                        onClick={resetFilters}
                                    >
                                        Clear all filters
                                    </button>
                                </div>
                            )}
                        </section>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}

export default Buy;
