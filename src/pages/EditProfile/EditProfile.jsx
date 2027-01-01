import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Nav from "../../components/nav/nav";
import Footer from "../../components/Footer/Footer";
import { getLoggedInUser, updateStoredUser } from "../../lib/auth";
import "./EditProfile.css";

function EditProfile() {
    const navigate = useNavigate();
    const user = getLoggedInUser();

    const [name, setName] = useState(user?.name || "");
    const [password, setPassword] = useState(user?.password || "");
    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState({});
    const [feedback, setFeedback] = useState(null);

    if (!user) return null;

    const initials = (name.trim() || user.name || "Student")
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part.charAt(0).toUpperCase())
        .join("");

    const handleSave = (event) => {
        event.preventDefault();

        const nextErrors = {};

        if (name.trim().length < 2) {
            nextErrors.name = "Enter your name using at least 2 characters.";
        }
        if (password.trim().length < 4) {
            nextErrors.password = "Password must be at least 4 characters.";
        }

        if (Object.keys(nextErrors).length > 0) {
            setErrors(nextErrors);
            setFeedback({ type: "error", message: "Please fix the highlighted fields." });
            return;
        }

        try {
            updateStoredUser(user, { name, password });
        } catch {
            setFeedback({
                type: "error",
                message: "The profile could not be saved because browser storage is unavailable."
            });
            return;
        }

        setErrors({});
        setFeedback({ type: "success", message: "Profile updated successfully." });
    };

    return (
        <div className="app-page">
            <Nav />

            <main className="app-main">
                <div className="narrow-container edit-profile-page">
                    <Link to="/account" className="back-link">
                        ← Back to account
                    </Link>

                    <header className="page-heading edit-profile-heading">
                        <span className="eyebrow">Account settings</span>
                        <h1>Edit profile</h1>
                        <p>Update the name and password stored for this local account.</p>
                    </header>

                    <form className="edit-profile-card" onSubmit={handleSave} noValidate>
                        <div className="edit-profile-summary">
                            <span className="edit-profile-summary__avatar" aria-hidden="true">
                                {initials || "S"}
                            </span>
                            <div>
                                <strong>{name.trim() || user.name}</strong>
                                <span>College UID: {user.uid}</span>
                            </div>
                        </div>

                        <div className="field">
                            <label className="field-label" htmlFor="edit-name">
                                Full name
                            </label>
                            <input
                                id="edit-name"
                                className="input"
                                type="text"
                                value={name}
                                maxLength={60}
                                aria-invalid={Boolean(errors.name)}
                                onChange={(event) => {
                                    setName(event.target.value);
                                    if (errors.name) {
                                        setErrors((previous) => ({ ...previous, name: "" }));
                                    }
                                }}
                                placeholder="Enter your name"
                            />
                            {errors.name && <span className="field-error">{errors.name}</span>}
                        </div>

                        <div className="field">
                            <label className="field-label" htmlFor="edit-uid">
                                College UID
                            </label>
                            <input
                                id="edit-uid"
                                className="input"
                                type="text"
                                value={user.uid}
                                disabled
                            />
                            <span className="field-hint">
                                Your College UID identifies the account and cannot be changed.
                            </span>
                        </div>

                        <div className="field">
                            <label className="field-label" htmlFor="edit-password">
                                Password
                            </label>
                            <div className="edit-password-field">
                                <input
                                    id="edit-password"
                                    className="input"
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    aria-invalid={Boolean(errors.password)}
                                    onChange={(event) => {
                                        setPassword(event.target.value);
                                        if (errors.password) {
                                            setErrors((previous) => ({
                                                ...previous,
                                                password: ""
                                            }));
                                        }
                                    }}
                                    placeholder="Enter your password"
                                    autoComplete="new-password"
                                />
                                <button
                                    type="button"
                                    className="edit-password-toggle"
                                    onClick={() => setShowPassword((visible) => !visible)}
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                >
                                    {showPassword ? "Hide" : "Show"}
                                </button>
                            </div>
                            {errors.password && (
                                <span className="field-error">{errors.password}</span>
                            )}
                        </div>

                        {feedback && (
                            <div
                                className={`alert alert--${feedback.type}`}
                                role={feedback.type === "error" ? "alert" : "status"}
                            >
                                {feedback.message}
                            </div>
                        )}

                        <div className="edit-profile-actions">
                            <button
                                type="button"
                                className="btn btn-secondary btn-lg"
                                onClick={() => navigate("/account")}
                            >
                                Cancel
                            </button>
                            <button type="submit" className="btn btn-primary btn-lg">
                                Save changes
                            </button>
                        </div>
                    </form>
                </div>
            </main>

            <Footer />
        </div>
    );
}

export default EditProfile;
