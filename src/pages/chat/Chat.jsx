import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Nav from "../../components/nav/nav";
import Footer from "../../components/Footer/Footer";
import { getLoggedInUser } from "../../lib/auth";
import {
    ensureThread,
    formatChatStamp,
    formatMessageTime,
    getAllThreads,
    sendChatMessage
} from "../../lib/chat";
import {
    PLACEHOLDER_IMAGE,
    getAllListings,
    getListingById
} from "../../lib/listings";
import "./Chat.css";

function ChatView({ productId }) {
    const navigate = useNavigate();
    const user = getLoggedInUser();
    const product = useMemo(() => getListingById(productId), [productId]);
    const allListings = useMemo(() => getAllListings(), []);

    const isOwnListing = Boolean(user && product?.sellerUid === user.uid);

    const [messages, setMessages] = useState(() => {
        if (!user || !product || isOwnListing) return [];
        return ensureThread(user.uid, product.id);
    });
    const [message, setMessage] = useState("");
    const [feedback, setFeedback] = useState(null);
    const messagesEndRef = useRef(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ block: "nearest" });
    }, [messages.length]);

    if (!product) {
        return (
            <div className="app-page">
                <Nav />
                <main className="app-main product-missing">
                    <div className="narrow-container empty-state">
                        <h1>Conversation not found</h1>
                        <p>
                            The listing this chat belongs to could not be found. It may have been
                            removed.
                        </p>
                        <button
                            type="button"
                            className="btn btn-primary"
                            onClick={() => navigate("/buy")}
                        >
                            Back to marketplace
                        </button>
                    </div>
                </main>
                <Footer />
            </div>
        );
    }

    const handleImageError = (event) => {
        event.currentTarget.onerror = null;
        event.currentTarget.src = PLACEHOLDER_IMAGE;
    };

    const conversations = Object.entries(getAllThreads(user?.uid))
        .map(([listingId, threadMessages]) => {
            const listing = allListings.find((item) => String(item.id) === String(listingId));
            const lastMessage = threadMessages?.[threadMessages.length - 1];
            if (!listing || !lastMessage) return null;
            return { listing, lastMessage };
        })
        .filter(Boolean)
        .sort((first, second) => second.lastMessage.sentAt - first.lastMessage.sentAt);

    const handleSend = (event) => {
        event.preventDefault();

        if (!message.trim() || !user) return;

        const result = sendChatMessage(user.uid, product.id, message);

        if (!result.ok) {
            setFeedback({ type: "error", message: result.error });
            return;
        }

        setMessages(result.messages);
        setMessage("");
        setFeedback(null);
    };

    return (
        <div className="app-page">
            <Nav />

            <main className="app-main">
                <div className="container chat-page">
                    <div className="chat-shell">
                        <aside className="chat-sidebar" aria-label="Conversations">
                            <div className="chat-sidebar__head">
                                <h2>Messages</h2>
                                <span>{conversations.length}</span>
                            </div>

                            <div className="chat-threads">
                                {conversations.length > 0 ? (
                                    conversations.map(({ listing, lastMessage }) => {
                                        const active = String(listing.id) === String(product.id);

                                        return (
                                            <Link
                                                key={listing.id}
                                                to={`/chat/${listing.id}`}
                                                className={`chat-thread${active ? " is-active" : ""}`}
                                            >
                                                <span className="chat-thread__avatar" aria-hidden="true">
                                                    {(listing.seller || "S").charAt(0).toUpperCase()}
                                                </span>
                                                <span className="chat-thread__copy">
                                                    <span className="chat-thread__top">
                                                        <strong>{listing.seller}</strong>
                                                        <small>{formatChatStamp(lastMessage.sentAt)}</small>
                                                    </span>
                                                    <span className="chat-thread__listing">
                                                        {listing.name}
                                                    </span>
                                                    <span className="chat-thread__preview">
                                                        {lastMessage.from === "me" ? "You: " : ""}
                                                        {lastMessage.text}
                                                    </span>
                                                </span>
                                            </Link>
                                        );
                                    })
                                ) : (
                                    <p className="chat-sidebar__empty">
                                        Conversations started from a product page will appear here.
                                    </p>
                                )}
                            </div>
                        </aside>

                        <section className="chat-main" aria-label={`Chat about ${product.name}`}>
                            <header className="chat-header">
                                <div className="chat-header__identity">
                                    <span className="chat-header__avatar" aria-hidden="true">
                                        {(product.seller || "S").charAt(0).toUpperCase()}
                                    </span>
                                    <div>
                                        <h1>{product.seller}</h1>
                                        <p>{product.name}</p>
                                    </div>
                                </div>

                                <Link to="/messages" className="chat-all-link">
                                    All messages
                                </Link>
                            </header>

                            <div className="chat-product-strip">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    onError={handleImageError}
                                />
                                <div>
                                    <strong>{product.name}</strong>
                                    <span>
                                        ₹{Number(product.price).toLocaleString("en-IN")} ·{" "}
                                        {product.condition} · {product.location}
                                    </span>
                                </div>
                                <Link to={`/product/${product.id}`} className="btn btn-secondary btn-sm">
                                    View listing
                                </Link>
                            </div>

                            {isOwnListing ? (
                                <div className="chat-own-state">
                                    <h2>This is your listing</h2>
                                    <p>
                                        Chat is available on items listed by other sellers. Your
                                        listing is visible to other local accounts in this browser.
                                    </p>
                                    <Link to={`/product/${product.id}`} className="btn btn-secondary">
                                        View your listing
                                    </Link>
                                </div>
                            ) : (
                                <>
                                    <div className="chat-messages" aria-live="polite" aria-label="Conversation">
                                        {messages.map((item) => (
                                            <div
                                                key={item.id}
                                                className={`chat-message chat-message--${
                                                    item.from === "me" ? "sent" : "received"
                                                }`}
                                            >
                                                <div className="chat-bubble">
                                                    <p>{item.text}</p>
                                                    <span>{formatMessageTime(item.sentAt)}</span>
                                                </div>
                                            </div>
                                        ))}
                                        <div ref={messagesEndRef} />
                                    </div>

                                    <div className="chat-composer-wrap">
                                        <p className="chat-note">
                                            Demo chat · Messages are saved in this browser only.
                                        </p>

                                        {feedback && (
                                            <div className="alert alert--error" role="alert">
                                                {feedback.message}
                                            </div>
                                        )}

                                        <form className="chat-composer" onSubmit={handleSend}>
                                            <label className="sr-only" htmlFor="chat-message">
                                                Message
                                            </label>
                                            <input
                                                id="chat-message"
                                                className="chat-composer__input"
                                                type="text"
                                                placeholder="Write a message..."
                                                value={message}
                                                maxLength={1000}
                                                autoComplete="off"
                                                onChange={(event) => setMessage(event.target.value)}
                                            />
                                            <button
                                                type="submit"
                                                className="btn btn-primary"
                                                disabled={!message.trim()}
                                            >
                                                Send
                                            </button>
                                        </form>
                                    </div>
                                </>
                            )}
                        </section>
                    </div>
                </div>
            </main>
        </div>
    );
}

function Chat() {
    const { id } = useParams();
    return <ChatView key={id} productId={id} />;
}

export default Chat;
