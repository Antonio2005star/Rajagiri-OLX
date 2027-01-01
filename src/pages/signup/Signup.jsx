import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import "../../styles/auth.css";
import { getLoggedInUser, registerUser } from "../../lib/auth";

function Signup() {
    const navigate = useNavigate();

    const [uid, setUid] = useState("");
    const [name, setName] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [feedback, setFeedback] = useState(null);

    const currentUser = getLoggedInUser();

    if (currentUser) {
        return <Navigate to="/home" replace />;
    }

    const handleSubmit = (event) => {
        event.preventDefault();

        if (!uid.trim() || !name.trim() || !password.trim() || !confirmPassword.trim()) {
            setFeedback({ type: "error", message: "Please fill in every field." });
            return;
        }

        if (password.trim() !== confirmPassword.trim()) {
            setFeedback({ type: "error", message: "Passwords do not match." });
            return;
        }

        const result = registerUser({ uid, name, password });

        if (!result.ok) {
            setFeedback({ type: "error", message: result.error });
            return;
        }

        navigate("/", {
            replace: true,
            state: {
                notice: "Account created. Log in with your new UID to continue.",
                from: "/home"
            }
        });
    };

    return (
        <main className="auth-page">
            <div className="auth-shell">
                <section className="auth-showcase" aria-label="About Spot">
                    <Link to="/" className="auth-brand">
                        <img src="/images/logo.jpg" alt="" />
                        <span>
                            <strong>Spot.</strong>
                            <small>Rajagiri Marketplace</small>
                        </span>
                    </Link>

                    <div className="auth-showcase__copy">
                        <span className="auth-kicker">Join the campus marketplace</span>
                        <h1>Turn things you no longer need into someone else&apos;s find.</h1>
                        <p>
                            Create a Spot account to save listings, message sellers, and put
                            your own items on the marketplace.
                        </p>
                    </div>

                    <p className="auth-showcase__foot">Spot / Rajagiri Marketplace · Student prototype</p>
                </section>

                <section className="auth-panel">
                    <div className="auth-card">
                        <div className="auth-card__header">
                            <h2>Create your account</h2>
                            <p>Use your College UID so buyers and sellers know you are part of the campus.</p>
                        </div>

                        <form className="auth-form" onSubmit={handleSubmit} noValidate>
                            <div className="field">
                                <label className="field-label" htmlFor="signup-uid">
                                    College UID
                                </label>
                                <input
                                    className="input"
                                    id="signup-uid"
                                    type="text"
                                    placeholder="Example: U2403000"
                                    value={uid}
                                    onChange={(event) => setUid(event.target.value)}
                                    autoComplete="username"
                                    required
                                />
                            </div>

                            <div className="field">
                                <label className="field-label" htmlFor="signup-name">
                                    Full name
                                </label>
                                <input
                                    className="input"
                                    id="signup-name"
                                    type="text"
                                    placeholder="Enter your name"
                                    value={name}
                                    onChange={(event) => setName(event.target.value)}
                                    autoComplete="name"
                                    required
                                />
                            </div>

                            <div className="field">
                                <label className="field-label" htmlFor="signup-password">
                                    Password
                                </label>
                                <div className="password-field">
                                    <input
                                        className="input"
                                        id="signup-password"
                                        type={showPassword ? "text" : "password"}
                                        placeholder="At least 8 characters"
                                        value={password}
                                        onChange={(event) => setPassword(event.target.value)}
                                        autoComplete="new-password"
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

                            <div className="field">
                                <label className="field-label" htmlFor="signup-confirm">
                                    Confirm password
                                </label>
                                <input
                                    className="input"
                                    id="signup-confirm"
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Re-enter your password"
                                    value={confirmPassword}
                                    onChange={(event) => setConfirmPassword(event.target.value)}
                                    autoComplete="new-password"
                                    required
                                />
                            </div>

                            {feedback && (
                                <div className="alert alert--error" role="alert">
                                    {feedback.message}
                                </div>
                            )}

                            <button type="submit" className="btn btn-primary btn-lg btn-block auth-submit">
                                Create account
                            </button>
                        </form>

                        <p className="auth-switch">
                            Already have an account? <Link to="/">Log in</Link>
                        </p>
                    </div>
                </section>
            </div>
        </main>
    );
}

export default Signup;
