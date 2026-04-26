# 🎬 Movie_Booking_API_Node

A scalable backend API for a Movie Ticket Booking System (BookMyShow clone) built using **Node.js, Express, MongoDB, and Redis**.

This project follows a **clean layered architecture (Controller → Service → Repository)** to ensure scalability, maintainability, and production-level design patterns.

It implements real-world backend features like booking flow, payment processing, coupon system, reviews, and high-performance caching.

---

## 🚀 Features

### 👤 User Module
- User registration and authentication
- Role-based access control (Admin / Customer / Theater Owner)
- User status management (Pending / Approved)
- Secure role and status updates

### 🎬 Movie Module
- Create, update, delete movies
- Fetch movies with filtering support
- Redis caching for high-performance read operations

### 🎭 Theater Module
- Manage theaters (CRUD)
- Assign/remove movies from theaters
- Filter theaters by city, pincode, or movie
- Manage theater-movie relationships efficiently

### 🪑 Screen & Show Module
- Create screens inside theaters
- Schedule movie shows
- Manage seat configuration per show
- Cache invalidation on updates

### 🎟 Booking Module
- Ticket booking with seat validation
- Booking lifecycle:
  - IN_PROCESS
  - SUCCESSFULL
  - CANCELLED
  - EXPIRED
- Coupon integration for discounts
- Booking expiry logic (time-based validation)

### 💳 Payment Module
- Payment processing linked to bookings
- Payment validation against booking amount
- Automatic booking confirmation on success
- Seat updates after successful payment

### 🏷 Coupon Module
- Create and manage discount coupons
- Percentage and flat discount support
- Unique coupon code validation

### ⭐ Review Module
- Users can review movies after booking
- Rating system (1–5 stars)
- One review per user per movie
- Verified review support

---

## ⚡ Performance Optimization (Redis)

- Redis caching implemented across major modules
- Cache invalidation on create/update/delete operations
- Reduced database load significantly
- Improved API response time (~112ms → ~9ms)

### Cached Entities
- Movies
- Shows
- Theaters
- Users
- Bookings
- Payments
- Reviews

---

## 🧠 System Architecture

Client → Controller → Service Layer → Repository Layer → MongoDB → Redis

### 📌 Layer Responsibilities

**Controller Layer**
- Handles HTTP requests and responses
- Delegates logic to service layer

**Service Layer**
- Contains all business logic
- Handles validations, rules, and workflows
- Coordinates between multiple repositories

**Repository Layer**
- Direct database operations (Mongoose only)
- No business logic

**Redis**
- Caching frequently accessed data
- Reducing DB load
- Improving performance

---

## 🧰 Tech Stack

- Node.js
- Express.js
- MongoDB (Mongoose)
- Redis
- JavaScript (ES6+)

---

## 📦 Project Structure

src/
│
├── controllers/      # Request handlers
├── services/         # Business logic layer
├── repositories/     # Database layer (MongoDB only)
├── models/           # Mongoose schemas
├── routes/           # API routes
├── utils/            # Helpers (cache, constants, etc.)
├── middlewares/      # Auth, error handling
├── config/           # DB & Redis configuration
│
└── app.js

---

## 🧠 Key Highlights

- Clean layered architecture (Controller → Service → Repository)
- Scalable backend design ready for microservices
- Redis-based caching for performance optimization
- Centralized business logic in service layer
- Production-ready backend structure