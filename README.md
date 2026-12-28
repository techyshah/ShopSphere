
# ShopSphere – Modern E-commerce Platform

ShopSphere is a full-stack e-commerce web application built using React.js, Node.js, Express.js, and MongoDB. It provides a user-friendly shopping experience with product browsing, cart management, wishlist, secure authentication, order placement, and admin management.

## Features

### Customer Features
- Modern and responsive homepage.
- Browse and search products.
- View detailed product information.
- Add products to cart.
- Update product quantities and remove items.
- Add products to wishlist.
- User registration and login.
- Secure password encryption using bcrypt.
- JWT-based authentication.
- Protected user profile.
- Checkout with shipping address.
- Cash on Delivery option.
- Place orders and view order details.
- View order history.

### Admin Features
- Admin dashboard.
- Add, update, and delete products.
- Manage product inventory and stock.
- View customer orders.
- Update order delivery status.
- View registered customers.
- Search and filter products and customers.

## Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- React Router DOM
- Axios
- Lucide React
- Framer Motion

### Backend
- Node.js
- Express.js
- REST API
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs

### Database
- MongoDB Atlas

## Project Structure

```text
ShopSphere/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── .env
│   ├── server.js
│   └── package.json
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── common/
│   │   ├── layout/
│   │   ├── products/
│   │   ├── home/
│   │   └── admin/
│   │
│   ├── pages/
│   ├── context/
│   ├── services/
│   ├── data/
│   ├── utils/
│   ├── assets/
│   ├── App.jsx
│   └── main.jsx
│
├── index.html
├── package.json
└── README.md
```

## Installation and Setup

### Prerequisites
- Node.js
- npm
- MongoDB Atlas account
- Visual Studio Code

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd ShopSphere
```

### 2. Install Frontend Dependencies

```bash
npm install
```

### 3. Install Backend Dependencies

```bash
cd backend
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the backend folder.

Add the following variables:

```env
PORT=5000
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
JWT_SECRET=YOUR_SECRET_KEY
```

Replace the placeholder values with your own credentials.

### 5. Start the Backend

From the backend folder:

```bash
npm run dev
```

Backend runs at:

```text
http://localhost:5000
```

### 6. Start the Frontend

Open another terminal in the project root:

```bash
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

## API Routes

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/products | Get all products |
| GET | /api/products/:id | Get product details |
| POST | /api/products | Create product (Admin) |
| PUT | /api/products/:id | Update product (Admin) |
| DELETE | /api/products/:id | Delete product (Admin) |
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login user |
| GET | /api/auth/profile | Get user profile |
| POST | /api/orders | Place an order |
| GET | /api/orders/myorders | Get user orders |
| GET | /api/orders/admin/all | Get all orders (Admin) |
| GET | /api/users | Get all customers (Admin) |

## Security

- Passwords are hashed using bcryptjs.
- Authentication is implemented using JWT.
- Protected routes restrict unauthorized access.
- Admin routes require administrator privileges.
- Order totals and product stock are validated on the backend.
- Environment variables store sensitive configuration.

## Future Enhancements

- Online payment gateway integration.
- Product reviews and ratings.
- Order tracking.
- Email notifications.
- Advanced product recommendations.

## Author

**Project:** ShopSphere – Modern E-commerce Platform

**Domain:** Full Stack Web Development

## License

This project is developed for educational and academic purposes.