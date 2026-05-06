# Online Smartphone Shop (MERN Stack Refactor)

Welcome to the newly refactored **Online Smartphone Shop**! This project has been fully upgraded from a legacy MySQL/React architecture into a modern, production-ready **MERN (MongoDB, Express, React, Node.js)** full-stack application.

## 🚀 Key Features
* **Modern MERN Architecture:** Organized neatly into `client` (frontend) and `server` (backend) directories.
* **JWT Authentication:** Secure password hashing (bcrypt) and Token-based authentication.
* **Dynamic Product Catalog:** View smartphones, filter by brand, and use the search bar to find exactly what you're looking for.
* **Robust Shopping Cart:** Integrated MongoDB cart system to add items, modify quantities, and instantly calculate total prices.
* **Secure Checkout System:** Place orders using Cash on Delivery, mapped seamlessly to your user profile and order history.
* **Automated Data Seeding:** Pre-configured scripts (`seed_new.js` and `seed_manual.js`) to instantly populate the database with the newest flagship phones like the iPhone 17 Pro Max and Samsung Galaxy S26 Ultra.
* **Single-Command Startup:** Configured with `concurrently` to launch the entire stack with one command.

---

## 🔑 Test Credentials
Use the following credentials to test out the authentication, shopping cart, and checkout flow:

* **Email:** `test@gmail.com`
* **Password:** `password123`

---

## 🛠️ Installation & Setup

**1. Install Dependencies**
You will need to install the NPM packages for the root, the server, and the client:
```bash
npm install
cd server && npm install
cd ../client && npm install
```

**2. Environment Variables**
Inside the `server/` directory, there is an `.env` file. Make sure it contains:
```env
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.zkig86n.mongodb.net/?appName=Cluster0
PORT=5000
JWT_SECRET=your_super_secret_jwt_key
```

**3. MongoDB IP Whitelisting (Crucial Step)**
If your terminal ever shows an `SSL alert number 80` error, it means MongoDB is blocking your connection. 
* Go to [MongoDB Atlas](https://account.mongodb.com/)
* Click **Network Access** under Security.
* Click **+ Add IP Address** and select **Allow Access From Anywhere**.

**4. Run the Application**
From the root directory, simply run:
```bash
npm run dev
```
* The **React Frontend** will start on `http://localhost:5173/`
* The **Express Backend** will start on `http://localhost:5000/`

---

## 📦 Database Seeding
If your database is empty or you want to reset the products, simply run the seed script:
```bash
cd server
node seed_new.js
```
This will automatically inject all the high-quality product images and details into your MongoDB cluster!
