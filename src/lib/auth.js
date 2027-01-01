const USER_PREFIX = "user_";
const SESSION_KEY = "loggedInUser";

function readJson(key) {
    try {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : null;
    } catch {
        return null;
    }
}

export function getStoredUser(uid) {
    const key = String(uid || "").trim();
    if (!key) return null;
    const user = readJson(`${USER_PREFIX}${key}`);
    return user && typeof user === "object" ? user : null;
}

export function getLoggedInUser() {
    const user = readJson(SESSION_KEY);
    return user && typeof user === "object" && user.uid ? user : null;
}

export function saveSession(user) {
    try {
        localStorage.setItem(SESSION_KEY, JSON.stringify(user));
        return true;
    } catch {
        return false;
    }
}

export function clearSession() {
    localStorage.removeItem(SESSION_KEY);
}

export function authenticate(uidInput, passwordInput) {
    const uid = String(uidInput || "").trim();
    const password = String(passwordInput || "").trim();

    if (!uid || !password) {
        return { ok: false, error: "Enter your College UID and password." };
    }

    const user = getStoredUser(uid);

    if (!user) {
        return { ok: false, error: "Invalid College UID or password." };
    }

    if (String(user.password || "").trim() !== password) {
        return { ok: false, error: "Invalid College UID or password." };
    }

    return { ok: true, user };
}

export function registerUser({ uid: uidInput, name: nameInput, password: passwordInput }) {
    const uid = String(uidInput || "").trim();
    const name = String(nameInput || "").trim();
    const password = String(passwordInput || "").trim();

    if (!uid || !name || !password) {
        return { ok: false, error: "Please fill in every field." };
    }

    if (uid.length < 3) {
        return { ok: false, error: "College UID must be at least 3 characters." };
    }

    if (password.length < 4) {
        return { ok: false, error: "Password must be at least 4 characters." };
    }

    if (getStoredUser(uid)) {
        return { ok: false, error: "This UID is already registered." };
    }

    const user = { uid, name, password };

    try {
        localStorage.setItem(`${USER_PREFIX}${uid}`, JSON.stringify(user));
    } catch {
        return {
            ok: false,
            error: "Could not save the account in this browser. Storage may be full or unavailable."
        };
    }

    return { ok: true, user };
}

export function updateStoredUser(user, { name: nameInput, password: passwordInput }) {
    const name = String(nameInput || "").trim();
    const password = String(passwordInput || "").trim();
    const updatedUser = { ...user, name, password };

    localStorage.setItem(`${USER_PREFIX}${user.uid}`, JSON.stringify(updatedUser));
    localStorage.setItem(SESSION_KEY, JSON.stringify(updatedUser));

    return updatedUser;
}

export function verifyAndDeleteUser(uidInput, passwordInput) {
    const result = authenticate(uidInput, passwordInput);

    if (!result.ok) return result;

    localStorage.removeItem(`${USER_PREFIX}${result.user.uid}`);

    const currentUser = getLoggedInUser();
    if (currentUser && currentUser.uid === result.user.uid) {
        clearSession();
    }

    return { ok: true, user: result.user };
}
