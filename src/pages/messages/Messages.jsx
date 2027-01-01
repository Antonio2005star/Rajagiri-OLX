import { useMemo } from "react";
import { Link } from "react-router-dom";
import Nav from "../../components/nav/nav";
import Footer from "../../components/Footer/Footer";
import { getLoggedInUser } from "../../lib/auth";
import { formatChatStamp, getAllThreads } from "../../lib/chat";
import { PLACEHOLDER_IMAGE, getAllListings } from "../../lib/listings";
import "./Messages.css";

function Messages() {
    const user = getLoggedInUser();
    const allListings = useMemo(() => getAllListings(), []);

    if (!user) return null;

    const conversations = Object.entries(getAllThreads(user.uid))
        .map(([listingId, threadMessages]) => {
            const listing = allListings.find((item) => String(item.id) === String(listingId));
            const lastMessage = threadMessages?.[threadMessages.length - 1];
            if (!listing || !lastMessage) return null;
            return { listing, lastMessage };
        })
        .filter(Boolean)
        .sort((first, second) => second.lastMessage.sentAt - first.lastMessage.sentAt);

    const handleImageError = (event) => {
        event.currentTarget.onerror = null;
        event.currentTarget.src = PLACEHOLDER_IMAGE;
    };

    return (
        <div className="app-page">
            <Nav />

            <main className="app-main">
                <div className="container messages-page">
                    <header className="page-heading messages-heading">
                        <span className="eyebrow">Your inbox</span>
                        <h1>Messages</h1>
                        <p>
                            Continue a conversation about a listing. Demo chats are stored in
                            this browser.
                        </p>
                    </header>

                    {conversations.length > 0 ? (
                        <div className="messages-list">
                            {conversations.map(({ listing, lastMessage }) => (
                                <Link
                                    key={listing.id}
                                    to={`/chat/${listing.id}`}
                                    className="message-card"
                                >
                                    <img
                                        className="message-card__image"
                                        src={listing.image}
                                        alt=""
                                        onError={handleImageError}
                                    />

                                    <div className="message-card__copy">
                                        <div className="message-card__top">
                                            <strong>{listing.seller}</strong>
                                            <span>{formatChatStamp(lastMessage.sentAt)}</span>
                                        </div>
                                        <span className="message-card__listing">{listing.name}</span>
                                        <p>
                                            {lastMessage.from === "me" ? "You: " : ""}
                                            {lastMessage.text}
                                        </p>
                                    </div>

                                    <span className="message-card__arrow" aria-hidden="true">
                                        →
                                    </span>
                                </Link>
                            ))}
                        </div>
                    ) : (
                        <div className="empty-state">
                            <h2>No conversations yet</h2>
                            <p>
                                Open a listing and choose “Chat with seller” to start a
                                conversation about an item.
                            </p>
                            <Link to="/buy" className="btn btn-primary">
                                Browse listings
                            </Link>
                        </div>
                    )}
                </div>
            </main>

            <Footer />
        </div>
    );
}

export default Messages;
