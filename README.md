# 🍬 Zest – Sweet Shop Management System

Zest is a full-stack Sweet Shop Management System built as part of an interview-based technical assessment.  
It supports user authentication, role-based access (Admin/User), inventory management, cart functionality, and search & filtering of sweets.

---

## 🚀 Features

### 👤 Authentication
- User Registration & Login
- JWT-based authentication
- Role-based access (Admin / User)

### 🍭 Sweets Management
- View all available sweets
- Search sweets by name, category, and price range
- Purchase sweets (stock decreases automatically)
- Admin-only features:
  - Add new sweets
  - Restock sweets
  - Delete sweets

### 🛒 Cart
- Add sweets to cart
- Live cart count in navbar
- View cart items with total price
- Clear cart

### 🎨 UI
- Modern React SPA
- Clean dashboard layout
- Admin inventory panel
- Footer with shop details

---

## 🧑‍💻 Tech Stack

### Frontend
- React
- React Router
- Axios
- Lottie Animations

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- bcrypt for password hashing

### Database
- MongoDB (local via MongoDB Compass)

sweet-shop-management-system/
│
├── .gitignore
├── README.md
│
├── sweet-shop-backend/
│   │
│   ├── src/
│   │   │
│   │   ├── middleware/
│   │   │   └── auth.middleware.js
│   │   │
│   │   ├── models/
│   │   │   ├── sweet.model.js
│   │   │   └── user.model.js
│   │   │
│   │   ├── routes/
│   │   │   ├── auth.routes.js
│   │   │   ├── sweets.routes.js
│   │   │   └── index.js (optional if you have it)
│   │   │
│   │   ├── app.js
│   │   └── server.js
│   │
│   ├── tests/
│   │   │
│   │   ├── auth/
│   │   │   └── register.test.js
│   │   │
│   │   ├── models/
│   │   │   ├── sweet.model.test.js
│   │   │   └── user.model.test.js
│   │   │
│   │   └── sweets/
│   │       ├── addSweet.test.js
│   │       ├── getSweets.test.js
│   │       ├── purchaseSweet.test.js
│   │       ├── restockSweet.test.js
│   │       └── searchSweets.test.js
│   │
│   ├── jest.config.js
│   ├── jest.setup.js
│   ├── package.json
│   └── package-lock.json
│
├── sweet-shop-frontend/
│   │
│   ├── public/
│   │   └── vite.svg
│   │
│   ├── src/
│   │   │
│   │   ├── api/
│   │   │   └── axios.js
│   │   │
│   │   ├── assets/
│   │   │   ├── loginAnimation.json
│   │   │   └── zest-logo.png
│   │   │
│   │   ├── components/
│   │   │   ├── AuthLayout.jsx
│   │   │   ├── AuthSplitLayout.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── SweetsGrid.jsx
│   │   │   └── SweetsSearch.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── AdminInventory.jsx
│   │   │   ├── Cart.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Register.jsx
│   │   │
│   │   ├── routes/
│   │   │   └── ProtectedRoute.jsx
│   │   │
│   │   ├── utils/
│   │   │   ├── cart.js
│   │   │   └── useAuth.js
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── .gitignore
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── README.md
│   └── vite.config.js
│
└── (no node_modules, no .env committed)

## 📸 Screenshots

### 👤 User – Authentication

#### Login Page
![User Login](screenshots/USER/Login.png)

#### Register Page
![User Register](screenshots/USER/Register.png)


### 👤 User – Dashboard & Cart

#### User Dashboard
![User Dashboard 1](screenshots/USER/user-dashboard-1.png)
![User Dashboard 2](screenshots/USER/user-dashboard-2.png)

#### User Cart
![User Cart](screenshots/USER/user-cart.png)


### 🔍 User – Search & Filter Functionality

#### Search by Sweet Name
![Search by Name](screenshots/USER/search-sweet-name.png)

#### Search by Category
![Search by Category](screenshots/USER/search-by-category.png)

#### Search by Price Range
![Search by Minimum Price](screenshots/USER/search-by-minimum-prize.png)
![Search by Maximum Price](screenshots/USER/search-by-maximum-prize.png)

### 👑 Admin – Authentication

#### Admin Login
![Admin Login](screenshots/ADMIN/admin-login.png)

### 👑 Admin – Dashboard & Inventory Management

#### Admin Dashboard
![Admin Dashboard 1](screenshots/ADMIN/admin-dashboard-1.png)
![Admin Dashboard 2](screenshots/ADMIN/admin-dashboard-2.png)

#### Inventory Management
![Admin Inventory](screenshots/ADMIN/admin-inventory.png)

#### Add New Sweet
![Add Sweet](screenshots/ADMIN/admin-inventory-add-section.png)

#### View / Edit / Modify / Delete Sweet
![Edit Delete Sweet](screenshots/ADMIN/admin-view-edit-modify-delete.png)


### 🔍 Admin – Search & Filter

#### Search by Sweet Name
![Admin Search by Name](screenshots/ADMIN/search-by-sweet-name.png)

#### Search by Category
![Admin Search by Category](screenshots/ADMIN/search-by-sweet-category.png)

#### Search by Price Range
![Admin Search by Minimum Price](screenshots/ADMIN/search-by-sweet-minimum-price.png)
![Admin Search by Maximum Price](screenshots/ADMIN/search-by-sweet-maximum-price.png)

## ⚙️ Setup Instructions

### 🔹 Backend Setup
cd sweet-shop-backend
npm install
npm run dev

### 🔹 frontend Setup
cd sweet-shop-frontend
npm install
npm run dev

### 🔹 Frontend runs at:
http://localhost:5173

### 🔹 🔐 Role-Based Access (Admin & User)

Users are authenticated using JWT and assigned roles stored in the database.

#### 👤 Normal User
- Can register and log in
- View available sweets
- Search sweets by name, category, or price range
- Add sweets to cart
- Purchase sweets (quantity decreases automatically)
- View and clear cart

#### 👑 Admin User
Admin users are identified by the `admin` role in the database.

Example admin email:
admin@zest.com

Admins can:
1. Access the inventory management panel
2. Add new sweets
3. Restock existing sweets
4. Delete sweets from the system


### 🔹 🧪 Testing
Backend unit tests written using Jest
Tests cover authentication and sweets logic

### 🔹 My AI Usage
## 🤖 My AI Usage

I used AI tools as a development assistant during this project.

### Tools Used
- ChatGPT

### How I Used AI
- Assisted in designing backend API structure and authentication flow
- Helped debug edge cases in user registration, login, and role-based access
- Assisted in writing and refining backend unit and integration tests
- Provided guidance for frontend API integration logic (authentication-related only)

### What I Implemented Independently
- Complete frontend UI design and component structure
- State management, routing, and user experience
- Business logic for sweets management, inventory, and cart
- Final validation, refactoring, and testing of all code

### Reflection
AI significantly improved productivity by accelerating debugging and test
scaffolding. All architectural decisions, business logic, and final
implementations were fully understood, validated, and owned by me.


### 🔹Reflection:
AI helped speed up debugging and learning, but all logic, integration, and decisions were reviewed and implemented manually to ensure correctness and understanding.

### 🔹📸 Screenshots


### 🔹👤 Author
Kannaiahgari Sai Manish
📞 9030462718
📍 Hyderabad, Kukatpally, Telangana – 500085
🇮🇳 India

### 🔹📄 License
© 2025 Zest – The Essence of Mithai. All rights reserved.