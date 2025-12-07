📘 PRODUCT SHOWCASE – Full-Stack Web Application

A complete end-to-end Product Showcase platform built with modern full-stack technologies.
This project highlights clean architecture, modular code organization, and real-world development practices.

🚀 Tech Stack
Frontend

⚛️ React.js
🎨 Modern UI components
🔗 API integration with Axios

Backend

🟢 Node.js
🚏 Express.js REST APIs
🔒 Middleware-based validation & authentication

Database

🗄️ SQLite (Lightweight & fast)
🧱 SQL schema + seed data
📂 Project Overview

This application allows users to browse products, filter categories, view details, and submit enquiries — all powered by a fully functional API layer.
The codebase is clean, scalable, and divided into clear modules following industry standards.

The repository demonstrates expertise in:

✔ Full-stack application architecture
✔ REST API development
✔ React component structuring
✔ Database design & queries
✔ Error handling & middleware
✔ Organized folder hierarchy

📂 Project Structure

PRODUCT-SHOWCASE/
│
├── backend/
│   ├── package.json
│   ├── .env.example
│   │
│   ├── db/
|   |   |---checkImages.js
│   │   ├── schema.sql
│   │   ├── seed.sql
│   │   ├── init.js
│   │   └── database.sqlite
│   │
│   └── src/
│       ├── server.js
│       │
│       ├── config/
│       │   └── db.js
│       │
│       ├── middleware/
│       │   ├── errorHandler.js
│       │   └── adminAuth.js
│       │
│       ├── models/
│       │   ├── productModel.js
│       │   └── enquiryModel.js
│       │
│       ├── controllers/
│       │   ├── productsController.js
│       │   └── enquiriesController.js
│       │
│       └── routes/
│           ├── products.js
│           └── enquiries.js
│
├── frontend/
│   ├── package.json
│   │
│   └── src/
│       ├── index.js
│       ├── App.js
│       ├── api.js
│       │
│       ├── components/
│       │   ├── ProductList.js
│       │   ├── ProductCard.js
│       │   ├── ProductFilters.js
│       │   ├── Pagination.js
│       │   ├── ProductDetailsPage.js
│       │   ├── EnquiryModal.js
│       │   ├── Loader.js
│       │   └── ErrorMessage.js
│       │
│       └── styles/
│           ├── global.css
│           ├── layout.css
│           ├── product.css
│           └── enquiry.css
│
└── README.md


--------------------------------------------------------------------------------------------------------

## 🧠 Project Sections

---

## 1️⃣ React Frontend – Product Catalog System

The frontend includes:

### ✔ Product Listing Page
- Displays all products  
- Pagination  
- Smooth animations (fade & hover)  
- Fully responsive grid layout  

### ✔ Filters + Search
- Search by product name  
- Filter by category  
- URL sync using query params  

### ✔ Product Details Page
- High-quality image  
- Full description  
- Pricing information  
- Enquiry button  

### ✔ Enquiry Modal
- User fills: name, email, phone, message  
- Validation included  


💻 Run frontend:

```bash
cd frontend
npm install
npm start

_________________________________________________________________________________________________________________

2️⃣ Backend – API + Database (Node + Express + SQLite)

The backend provides fully functional REST APIs for:

✔ Products API
-> GET /api/products

Supports search, filters, pagination

-> GET /api/products/:id

✔ Enquiries API
-> POST /api/enquiries
-> GET /api/enquiries (Admin)

✔ Database Setup

schema.sql creates tables
seed.sql inserts sample products (with real images)
init.js runs schema + seed automatically

Database tables:

🛍 products

id
name
category
short_desc
long_desc
price
image_url
created_at

📩 enquiries

id
product_id
name
email
phone
message
created_at

💻Run backend:

cd backend
npm install
npm start

___________________________________________________________________________________________________________________________

3️⃣ SQLite Database – Product & Enquiry Management

Includes:

✔ Table creation (schema.sql)
✔ Full product seed data with real Unsplash images (seed.sql)
✔ Test scripts (checkImages.js)
✔ Auto-initializer (init.js)

Database file:
backend/db/database.sqlite


HOW TO RUN THE PROJECT (Both Apps)
1️⃣ Start Backend
cd backend
npm start       ------------------------------- Runs on: http://localhost:4000

2️⃣ Start Frontend
cd frontend
npm start       ------------------------------- Runs on: http://localhost:3000


📩 Submission Links
Published URL: (Your deployed link here)

GitHub Repository:
👉 https://github.com/ManojHubBuilds/ProductShowcase_App

🎉 Completed By

Manoj Gugulothu
Full Stack Developer 

🔚 END OF README


