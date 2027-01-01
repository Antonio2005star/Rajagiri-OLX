const SAVED_PREFIX = "spot_saved_";

function savedKey(uid) {
    return `${SAVED_PREFIX}${uid || "guest"}`;
}

export function getSavedIds(uid) {
    try {
        const raw = localStorage.getItem(savedKey(uid));
        const parsed = raw ? JSON.parse(raw) : [];
        return new Set(Array.isArray(parsed) ? parsed.map(String) : []);
    } catch {
        return new Set();
    }
}

export function toggleSavedId(uid, id) {
    const next = getSavedIds(uid);
    const key = String(id);

    if (next.has(key)) next.delete(key);
    else next.add(key);

    try {
        localStorage.setItem(savedKey(uid), JSON.stringify([...next]));
    } catch {
        return getSavedIds(uid);
    }

    return next;
}

export function purgeSaved(uid) {
    localStorage.removeItem(savedKey(uid));
}
