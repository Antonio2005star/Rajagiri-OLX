import { useState } from "react";
import { Link, NavLink, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { clearSession, getLoggedInUser } from "../../lib/auth";
import "./nav.css";

function NavLinkItem({ to, children, onClick }) {
    return (
        <NavLink
            to={to}
            onClick={onClick}
            className={({ isActive }) => `site-nav__link${isActive ? " is-active" : ""}`}
        >
            {children}
        </NavLink>
    );
}

function Nav() {
    const navigate = useNavigate();
    const location = useLocation();
    const [searchParams, setSearchParams] = useSearchParams();
    const [search, setSearch] = useState("");
    const [menuOpen, setMenuOpen] = useState(false);

    const user = getLoggedInUser();
    const isBuyPage = location.pathname === "/buy";
    const searchValue = isBuyPage ? searchParams.get("q") || "" : search;

    const closeMenu = () => setMenuOpen(false);

    const handleSearchChange = (event) => {
        const nextValue = event.target.value;

        if (isBuyPage) {
            const nextParams = new URLSearchParams(searchParams);
            if (nextValue) nextParams.set("q", nextValue);
            else nextParams.delete("q");
            nextParams.delete("page");
            setSearchParams(nextParams, { replace: true });
        } else {
            setSearch(nextValue);
        }
    };

    const handleSearchSubmit = (event) => {
        event.preventDefault();
        const query = searchValue.trim();
        closeMenu();
        navigate(query ? `/buy?q=${encodeURIComponent(query)}` : "/buy");
        setSearch("");
    };

    const handleLogout = () => {
        clearSession();
        closeMenu();
        navigate("/", { replace: true });
    };

    return (
        <header className="site-header">
            <div className="container site-header__inner">
                <Link to="/home" className="site-brand" onClick={closeMenu}>
                    <img src="/images/logo.jpg" alt="" />
                    <span>
                        <strong>Spot.</strong>
                        <small>Rajagiri Marketplace</small>
                    </span>
                </Link>

                <form className="site-search" role="search" onSubmit={handleSearchSubmit}>
                    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
                        <path
                            fill="currentColor"
                            d="M10.5 3a7.5 7.5 0 1 0 4.63 13.4l4.23 4.24 1.42-1.42-4.24-4.23A7.5 7.5 0 0 0 10.5 3Zm0 2a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11Z"
                        />
                    </svg>
                    <input
                        type="search"
                        value={searchValue}
                        onChange={handleSearchChange}
                        placeholder="Search books, laptops, hostel items..."
                        aria-label="Search listings"
                    />
                    <button type="submit">Search</button>
                </form>

                <nav className="site-nav" aria-label="Main navigation">
                    <NavLinkItem to="/home">Home</NavLinkItem>
                    <NavLinkItem to="/buy">Buy</NavLinkItem>

                    {user ? (
                        <>
                            <NavLinkItem to="/messages">Messages</NavLinkItem>
                            <Link to="/sell" className="site-nav__sell">
                                + Sell
                            </Link>
                            <Link to="/account" className="site-nav__account">
                                <span className="site-nav__avatar" aria-hidden="true">
                                    {(user.name || "S").trim().charAt(0).toUpperCase()}
                                </span>
                                <span>Account</span>
                            </Link>
                            <button type="button" className="site-nav__logout" onClick={handleLogout}>
                                Logout
                            </button>
                        </>
                    ) : (
                        <Link to="/" className="btn btn-primary btn-sm">
                            Log in
                        </Link>
                    )}
                </nav>

                <button
                    type="button"
                    className="site-menu-toggle"
                    aria-expanded={menuOpen}
                    aria-controls="mobile-navigation"
                    aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                    onClick={() => setMenuOpen((open) => !open)}
                >
                    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">
                        {menuOpen ? (
                            <path
                                fill="currentColor"
                                d="m6.4 5 5.6 5.6L17.6 5 19 6.4 13.4 12l5.6 5.6-1.4 1.4-5.6-5.6L6.4 19 5 17.6l5.6-5.6L5 6.4 6.4 5Z"
                            />
                        ) : (
                            <path
                                fill="currentColor"
                                d="M4 7h16v2H4V7Zm0 4h16v2H4v-2Zm0 4h16v2H4v-2Z"
                            />
                        )}
                    </svg>
                </button>
            </div>

            {menuOpen && (
                <div className="site-mobile-menu" id="mobile-navigation">
                    <div className="container">
                        <form className="site-search site-search--mobile" role="search" onSubmit={handleSearchSubmit}>
                            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
                                <path
                                    fill="currentColor"
                                    d="M10.5 3a7.5 7.5 0 1 0 4.63 13.4l4.23 4.24 1.42-1.42-4.24-4.23A7.5 7.5 0 0 0 10.5 3Zm0 2a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11Z"
                                />
                            </svg>
                            <input
                                type="search"
                                value={searchValue}
                                onChange={handleSearchChange}
                                placeholder="Search listings..."
                                aria-label="Search listings"
                            />
                            <button type="submit">Go</button>
                        </form>

                        <nav className="site-mobile-nav" aria-label="Mobile navigation">
                            <NavLinkItem to="/home" onClick={closeMenu}>Home</NavLinkItem>
                            <NavLinkItem to="/buy" onClick={closeMenu}>Buy</NavLinkItem>

                            {user ? (
                                <>
                                    <NavLinkItem to="/messages" onClick={closeMenu}>Messages</NavLinkItem>
                                    <NavLinkItem to="/account" onClick={closeMenu}>Account</NavLinkItem>
                                    <Link to="/sell" className="btn btn-accent" onClick={closeMenu}>
                                        + Sell an item
                                    </Link>
                                    <button type="button" className="btn btn-secondary" onClick={handleLogout}>
                                        Logout
                                    </button>
                                </>
                            ) : (
                                <Link to="/" className="btn btn-primary" onClick={closeMenu}>
                                    Log in
                                </Link>
                            )}
                        </nav>
                    </div>
                </div>
            )}
        </header>
    );
}

export default Nav;
