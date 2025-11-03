# MERN E-Commerce Product Catalog

This is a full-stack MERN (MongoDB, Express, React, Node.js) application built as a portfolio project. It features a complete user authentication system, dynamic product search, and a user-specific wishlist.



## Key Features
* **Full-Stack MERN Architecture:** Built with a React frontend and a Node.js/Express.js backend.
* **RESTful API:** A complete backend API for managing products and users.
* **User Authentication:** Secure registration and login using `bcryptjs` for password hashing and **JSON Web Tokens (JWT)** for session management.
* **Protected Routes:** Backend middleware verifies user tokens to protect routes like the wishlist and user profile.
* **Dynamic Search:** A case-insensitive search feature that queries the MongoDB database using `$regex`.
* **User Wishlist:** Logged-in users can add, view, and remove items from their personal wishlist (a full CRUD feature).
* **Global State Management:** Uses React's Context API to manage the user's authentication status across the entire application.

## Tech Stack
* **Frontend:** React, React Router, Context API, Axios
* **Backend:** Node.js, Express.js
* **Database:** MongoDB (with Mongoose)
* **Authentication:** JSON Web Tokens (JWT), bcryptjs

## How to Run
1.  **Clone the repository.**
2.  **Backend:**
    ```bash
    cd backend
    npm install
    npm start
    ```
3.  **Frontend:**
    ```bash
    cd frontend
    npm install
    npm start
    ```