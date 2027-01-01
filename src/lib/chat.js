const CHATS_PREFIX = "spot_chats_";

function chatKey(uid) {
    return `${CHATS_PREFIX}${uid}`;
}

function readThreads(uid) {
    if (!uid) return {};

    try {
        const raw = localStorage.getItem(chatKey(uid));
        const parsed = raw ? JSON.parse(raw) : {};
        return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
    } catch {
        return {};
    }
}

function writeThreads(uid, threads) {
    localStorage.setItem(chatKey(uid), JSON.stringify(threads));
}

function createSeedMessages() {
    const now = Date.now();

    return [
        {
            id: `seed-${now}-1`,
            from: "me",
            text: "Hi! Is this item still available?",
            sentAt: now - 4 * 60 * 1000
        },
        {
            id: `seed-${now}-2`,
            from: "them",
            text: "Yes, it is still available.",
            sentAt: now - 2 * 60 * 1000
        }
    ];
}

export function ensureThread(uid, productId) {
    if (!uid) return [];

    const threads = readThreads(uid);
    const key = String(productId);

    if (!Array.isArray(threads[key])) {
        threads[key] = createSeedMessages();
        try {
            writeThreads(uid, threads);
        } catch {
            // The conversation can still be shown for this visit.
        }
    }

    return threads[key];
}

export function getAllThreads(uid) {
    return readThreads(uid);
}

export function sendChatMessage(uid, productId, textInput) {
    const text = String(textInput || "").trim();
    if (!uid || !text) return { ok: false, error: "Type a message first." };

    ensureThread(uid, productId);

    const threads = readThreads(uid);
    const key = String(productId);
    const message = {
        id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        from: "me",
        text,
        sentAt: Date.now()
    };

    threads[key] = [...(Array.isArray(threads[key]) ? threads[key] : []), message];

    try {
        writeThreads(uid, threads);
    } catch {
        return {
            ok: false,
            error: "The message could not be saved because browser storage is full."
        };
    }

    return { ok: true, messages: threads[key] };
}

export function purgeChats(uid) {
    localStorage.removeItem(chatKey(uid));
}

export function formatMessageTime(timestamp) {
    const date = new Date(Number(timestamp));
    if (Number.isNaN(date.getTime())) return "";

    return date.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit"
    });
}

export function formatChatStamp(timestamp) {
    const time = Number(timestamp);
    if (!Number.isFinite(time)) return "";

    const date = new Date(time);
    const now = new Date();
    const sameDay =
        date.getDate() === now.getDate() &&
        date.getMonth() === now.getMonth() &&
        date.getFullYear() === now.getFullYear();

    if (sameDay) return formatMessageTime(time);

    return date.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short"
    });
}
