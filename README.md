# WanderLust 🏡

A full-stack, Airbnb-inspired property listing platform built with Node.js and Express. Users can browse listings, create accounts, list their own properties, and leave reviews.

## Features

- **User Authentication & Authorization** — Secure signup/login with Passport.js, post-login redirect flows, and ownership-based access control (only owners can edit/delete their listings)
- **Property Listings (CRUD)** — Create, read, update, and delete property listings with image support
- **Reviews System** — Add and delete reviews on listings, with a Starability-based star rating component
- **Flash Messaging** — User feedback for actions (success/error) via connect-flash
- **Custom Error Handling** — Centralized error handling with a custom `ExpressError` class and `wrapAsync` utility to avoid repetitive try/catch blocks
- **Data Validation** — Server-side validation using Joi schemas
- **Responsive UI** — Styled with Bootstrap and custom CSS

## Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js |
| Framework | Express.js |
| Database | MongoDB with Mongoose |
| Templating | EJS |
| Authentication | Passport.js |
| Styling | Bootstrap, custom CSS |
| Validation | Joi |
| Rating UI | Starability |

## Architecture

The project follows the **MVC (Model-View-Controller)** pattern:

```
wanderlust/
├── models/          # Mongoose schemas (Listing, Review, User)
├── views/           # EJS templates
├── routes/          # Express routers (listings, reviews, users)
├── controllers/     # Route handler logic
├── middleware.js     # Auth & ownership middleware
├── utils/           # ExpressError, wrapAsync
├── public/          # CSS, client-side JS, images
├── schema.js         # Joi validation schemas
├── app.js            # App entry point
└── .env               # Environment variables (not committed)
```

Routes are refactored into separate router files with `mergeParams: true` used where nested routes (e.g., reviews under listings) need access to parent route params.

## Getting Started

### Prerequisites
- Node.js installed
- MongoDB (local or Atlas)

### Installation

```bash
git clone https://github.com/maham146/wanderlust.git
cd wanderlust
npm install
```

### Environment Variables

Create a `.env` file in the root directory:

```
ATLASDB_URL=your_mongodb_connection_string
SECRET=your_session_secret
```

### Run the App

```bash
node app.js
```

Then visit `http://localhost:3000` (or your configured port) in your browser.

## Key Implementation Notes

- Authentication is handled via **Passport.js**, with users redirected to their originally intended page after login.
- **Ownership middleware** ensures only the listing/review owner can modify or delete their content.
- Reviews are linked to listings via **Mongoose relationships** (references) and validated server-side with Joi.
- Common bugs resolved during development included `ERR_HTTP_HEADERS_SENT` (sending responses twice), `req.locals` vs `res.locals` typos, and CSS specificity conflicts with Bootstrap overrides.

## Future Improvements

- Image upload via Cloudinary
- Search and filter functionality
- Map integration for listing locations
- Booking/reservation system

## License

This project is for educational purposes.
