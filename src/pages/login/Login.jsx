import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import "../../styles/auth.css";
import {
    authenticate,
    getLoggedInUser,
    saveSession,
    verifyAndDeleteUser
} from "../../lib/auth";
import { purgeSaved } from "../../lib/saved";
import { purgeChats } from "../../lib/chat";
import { removeUserListings } from "../../lib/listings";

function AuthShowcase() {
    return (
        <section className="auth-showcase" aria-label="About Spot">
            <Link to="/" className="auth-brand">
                <img src="/images/logo.jpg" alt="" />
                <span>
                    <strong>Spot.</strong>
                    <small>Rajagiri Marketplace</small>
                </span>
            </Link>

            <div className="auth-showcase__copy">
                <span className="auth-kicker">Rajagiri student marketplace</span>
                <h1>Good things deserve a second home on campus.</h1>
                <p>
                    Buy, sell, and rehome useful essentials within the Rajagiri community.
                </p>
                <ul className="auth-points">
                    <li>Browse books, electronics, furniture, and more</li>
                    <li>Chat directly with the seller</li>
                    <li>List an item in a couple of minutes</li>
                </ul>
            </div>

            <p className="auth-showcase__foot">Spot / Rajagiri Marketplace · Student prototype</p>
        </section>
    );
}

function Login() {
    const navigate = useNavigate();
    const location = useLocation();

    const [uid, setUid] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [feedback, setFeedback] = useState(() =>
        location.state?.notice
            ? { type: "info", message: location.state.notice }
            : null
    );

    const currentUser = getLoggedInUser();

    if (currentUser) {
        return <Navigate to="/home" replace />;
    }

    const redirectTo =
        typeof location.state?.from === "string" && location.state.from.startsWith("/")
            ? location.state.from
            : "/home";

    const handleSubmit = (event) => {
        event.preventDefault();

        const result = authenticate(uid, password);

        if (!result.ok) {
            setFeedback({ type: "error", message: result.error });
            return;
        }

        if (!saveSession(result.user)) {
            setFeedback({
                type: "error",
                message: "Could not start the session because browser storage is unavailable."
            });
            return;
        }

        navigate(redirectTo, { replace: true });
    };

    const handleDeleteAccount = () => {
        const result = authenticate(uid, password);

        if (!result.ok) {
            setFeedback({
                type: "error",
                message: "Enter the account's UID and password before deleting it."
            });
            return;
        }

        const confirmed = window.confirm(
            `Delete the local account "${result.user.uid}"? Its saved items, chats, and listings will also be removed from this browser.`
        );

        if (!confirmed) return;

        const deleted = verifyAndDeleteUser(uid, password);

        if (!deleted.ok) {
            setFeedback({ type: "error", message: deleted.error });
            return;
        }

        purgeSaved(result.user.uid);
        purgeChats(result.user.uid);
        removeUserListings(result.user.uid);

        setUid("");
        setPassword("");
        setFeedback({ type: "success", message: "The local account was deleted from this browser." });
    };

    return (
        <main className="auth-page">
            <div className="auth-shell">
                <AuthShowcase />

                <section className="auth-panel">
                    <div className="auth-card">
                        <div className="auth-card__header">
                            <h2>Welcome back</h2>
                            <p>Log in to continue to Spot and the Rajagiri Marketplace.</p>
                        </div>

                        <form className="auth-form" onSubmit={handleSubmit} noValidate>
                            <div className="field">
                                <label className="field-label" htmlFor="login-uid">
                                    College UID
                                </label>
                                <input
                                    className="input"
                                    id="login-uid"
                                    type="text"
                                    placeholder="Enter your College UID"
                                    value={uid}
                                    onChange={(event) => setUid(event.target.value)}
                                    autoComplete="username"
                                    required
                                />
                            </div>

                            <div className="field">
                                <label className="field-label" htmlFor="login-password">
                                    Password
                                </label>
                                <div className="password-field">
                                    <input
                                        className="input"
                                        id="login-password"
                                        type={showPassword ? "text" : "password"}
                                        placeholder="Enter your password"
                                        value={password}
                                        onChange={(event) => setPassword(event.target.value)}
                                        autoComplete="current-password"
                                        required
                                    />
                                    <button
                                        type="button"
                                        className="password-toggle"
                                        onClick={() => setShowPassword((visible) => !visible)}
                                        aria-label={showPassword ? "Hide password" : "Show password"}
                                    >
                                        {showPassword ? "Hide" : "Show"}
                                    </button>
                                </div>
                            </div>

                            {feedback && (
                                <div
                                    className={`alert alert--${feedback.type}`}
                                    role={feedback.type === "error" ? "alert" : "status"}
                                >
                                    {feedback.message}
                                </div>
                            )}

                            <button type="submit" className="btn btn-primary btn-lg btn-block auth-submit">
                                Log in
                            </button>
                        </form>

                        <p className="auth-switch">
                            New to Spot? <Link to="/signup">Create an account</Link>
                        </p>

                        <div className="auth-danger-zone">
                            <p>Enter your UID and password above to remove a local account.</p>
                            <button
                                type="button"
                                className="auth-danger-link"
                                onClick={handleDeleteAccount}
                            >
                                Delete account
                            </button>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}

export default Login;
