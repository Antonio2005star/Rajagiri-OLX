# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## What this project is

Spot — Rajagiri Marketplace is a front-end student marketplace prototype built with React + Vite. It is designed as an OLX-style platform limited to the Rajagiri campus community, where students can browse items, list things for sale, save listings, and chat with sellers.

The project was not meant to be a full production marketplace. It was meant to demonstrate a complete, believable front-end product flow with real interaction and browser-based persistence.

## What I intended to show

I wanted to show that the prototype could support the main journey of a student marketplace:

- A new student can create an account and log in.
- A visitor can browse and search the catalogue.
- A buyer can filter, sort, save items, open product details, and start a conversation.
- A student can list an item with a photo and see it appear in the marketplace.
- A logged-in user can view their account, listings, saved items, and edit their profile.
- The application behaves consistently across desktop and mobile layouts.
- Every visible button/link has a real purpose, with clear empty, error, and success states.

I also wanted the prototype to be honest about its limitations. Since there is no backend, all data lives in the browser’s localStorage. Chat is labelled as a demo/local prototype, and purchase history is clearly marked as sample data rather than real orders.

## What I did in this project

1. Audited and repaired the existing prototype

- Reviewed the existing React/Vite project and identified broken flows, dead buttons, import casing issues, hardcoded account data, and non-persistent features.
- Kept the existing Spot/Rajagiri identity and blue/amber visual style instead of rebuilding the project from scratch.
- Fixed case-sensitive import paths so the project works consistently across different operating systems.

2. Rebuilt navigation and layout

- Restored a responsive sticky header with logo, search bar, navigation links, account/messages/sell actions, logout, and mobile menu.
- Added a footer with working links and category shortcuts, removing dead support-type links.
- Created shared layout styles, design tokens, buttons, form controls, alerts, badges, and empty states.

3. Implemented authentication and session handling

- Added signup, login, logout, validation, error messages, password show/hide, and account deletion.
- Preserved the existing user_<uid> and loggedInUser localStorage keys.
- Protected account, sell, edit-profile, messages, and chat routes so logged-out users are redirected to login.
- Added success notices when signing up or being redirected from a protected page.
- Account deletion clears the user’s local listings, saved items, chats, and session.

4. Built the Home landing page

- Added a marketplace hero section with clear calls to action.
- Added category shortcut cards with live listing counts.
- Added the latest six listings sorted by posting time.
- Added a sell call-to-action section.

5. Built the Buy catalogue

- Created a shared catalogue with all 25 seed listings.
- Added visible search, category filter, condition filter, maximum price, price presets, verified-only filter, and sorting.
- Added active filter chips, pagination, result counts, and a clear empty state.
- Synchronised filters and search with URL query parameters so links and refreshes preserve the view.
- Kept /products working as a redirect to /buy.

6. Built product details and saved items

- Created accessible product cards using real links rather than clickable divs.
- Product details show image, category, condition, verified status, price, location, posting time, seller, and description.
- Added image fallback handling for missing images.
- Added persistent saved items per user/guest, with heart buttons synced across Home, Buy, Product, and Account.
- Added correct states for missing products and the user’s own listings.

7. Made Sell fully functional

- Built a validated listing form with name, category, condition, price, pickup location, description, and optional photo.
- Added JPG/PNG/WEBP validation, image preview, and browser-side image resizing/compression.
- Saved new listings under spot_listings_v1.
- Made locally created listings appear in Home, Buy, and Account.
- Marked seed listings as verified and local listings as unverified, so the verified filter has real meaning.
- Added storage-error handling if browser storage is full.

8. Built Account and Edit Profile

- Account now uses the actual logged-in user instead of hardcoded details.
- Shows real locally created listings and saved items.
- Includes a clearly labelled sample purchase-history section.
- Added profile editing for name and password while keeping College UID fixed.
- Added validation, success/error feedback, and persistence after refresh.

9. Built Messages and Chat

- Added a Messages inbox listing existing demo conversations.
- Built a chat page with seeded demo messages, message sending, timestamps, and persistence per user.
- Saved chats under spot_chats_<uid>.
- Added a clear note that chat is a local browser prototype and there are no automatic seller replies.
- Prevented chatting on the user’s own listing and added a proper not-found state.

10. Tested and verified

- Ran ESLint successfully.
- Ran a production Vite build successfully.
- Browser-tested signup, login, logout, route guards, search, filters, sorting, pagination, saving, selling with image upload, chat persistence, profile updates, account deletion, 404 pages, and mobile layouts.
- Checked the browser console for runtime errors and checked forms/images for basic accessibility issues.

## What the prototype intentionally does not do

- No backend, database, or real multi-user sync.
- No payments, cart, checkout, orders, or admin dashboard.
- No support/ticket system.
- No real-time seller replies.
- Data is limited to the browser where it was created.
- Passwords are only stored locally for prototype demonstration, not securely hashed.
