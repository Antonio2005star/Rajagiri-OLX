import seedProducts from "../data/products";

const LOCAL_LISTINGS_KEY = "spot_listings_v1";

export const PLACEHOLDER_IMAGE = "/images/products/placeholder.svg";

function prepareListing(product, isLocal) {
    return {
        ...product,
        id: product.id,
        price: Number(product.price) || 0,
        verified: Boolean(product.verified),
        postedAt: Number(product.postedAt) || Date.now(),
        image: product.image || PLACEHOLDER_IMAGE,
        isLocal
    };
}

function readLocalListings() {
    try {
        const raw = localStorage.getItem(LOCAL_LISTINGS_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

export function getLocalListings() {
    return readLocalListings()
        .filter((item) => item && typeof item === "object" && item.id && item.name)
        .map((item) => prepareListing(item, true));
}

export function getAllListings() {
    const seedListings = seedProducts.map((item) => prepareListing(item, false));
    return [...getLocalListings(), ...seedListings];
}

export function getListingById(id) {
    return getAllListings().find((item) => String(item.id) === String(id)) || null;
}

export function createLocalListing(input, user) {
    if (!user || !user.uid) {
        return { ok: false, error: "Please log in before publishing a listing." };
    }

    const listing = {
        id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        name: String(input.name || "").trim(),
        category: String(input.category || "Others"),
        condition: String(input.condition || "Used"),
        price: Number(input.price) || 0,
        seller: String(user.name || "Rajagiri student"),
        sellerUid: user.uid,
        location: String(input.location || "").trim(),
        description: String(input.description || "").trim(),
        image: input.image || PLACEHOLDER_IMAGE,
        postedAt: Date.now(),
        verified: false
    };

    const next = [...readLocalListings(), listing];

    try {
        localStorage.setItem(LOCAL_LISTINGS_KEY, JSON.stringify(next));
    } catch {
        return {
            ok: false,
            error: "This listing could not be saved because browser storage is full. Try a smaller image."
        };
    }

    return { ok: true, listing: prepareListing(listing, true) };
}

export function removeUserListings(uid) {
    const next = readLocalListings().filter((item) => item.sellerUid !== uid);

    try {
        localStorage.setItem(LOCAL_LISTINGS_KEY, JSON.stringify(next));
    } catch {
        // The account is still removed even if cleanup cannot be saved.
    }
}

export function formatPosted(timestamp) {
    const time = Number(timestamp);
    if (!Number.isFinite(time)) return "";

    const diff = Math.max(0, Date.now() - time);
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return "Just now";
    if (minutes < 60) return `${minutes} min ago`;
    if (hours < 24) return hours === 1 ? "1 hour ago" : `${hours} hours ago`;
    if (days === 1) return "Yesterday";
    if (days < 7) return `${days} days ago`;

    return new Date(time).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short"
    });
}
