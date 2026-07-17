# 📚 Tuitioni - Tutor Finder & Booking Platform API

Tuitioni is a premium, real-time Tutor Finder and Booking Platform. This repository hosts the backend service powered by **Node.js**, **Express**, **TypeScript**, **Prisma ORM**, and **MongoDB**. It handles user registration/authentication with OTP, real-time private messaging over WebSockets, tutoring request management, scheduling, notification handling, Stripe-based payment processing, and admin moderations.

---

## 🚀 Features

- **🔐 Robust Auth System**: Secure user registration, login, logout, password change/reset, OTP generation, and verification.
- **🎓 Tutor Booking & Management**: Users can register as tutors or students. Features booking flows, availability matching, scheduling, and request status checks.
- **💬 Real-time Messaging (Socket.io)**: Instantly chat with tutors/students, share images/files, track online status, and room histories.
- **🔔 Notifications System**: Integrated Firebase Cloud Messaging (FCM) and WebSocket notifications for instant updates (bookings, payments, system warnings, reminders).
- **💳 Payment Gateway**: Secure tutor booking payments using **Stripe** (with webhook listeners for booking/payment confirmation).
- **⭐ Reviews & Ratings**: Post-session ratings and reviews for tutors.
- **🛡️ Admin Console**: User/tutor approval process, statistical dashboards, warnings, suspension controls, and account management.

---

## 🛠️ Tech Stack & Key Integrations

| Domain | Technologies / Libraries |
|---|---|
| **Core Framework** | Node.js, Express, TypeScript |
| **Database & ORM** | MongoDB, Prisma ORM |
| **Real-Time Communication** | Socket.io (WebSockets) |
| **Payments** | Stripe SDK & Webhooks |
| **Object Storage** | Cloudinary, AWS S3 / DigitalOcean Spaces |
| **Mailing Service** | Nodemailer, Brevo API |
| **Validation & Security** | Zod (Validation), Bcrypt (Hashing), JWT (Authentication) |

---

## ⚙️ Environment Variables Setup

Create a `.env` file in the root directory and configure the following variables:

```env
# Application Settings
NODE_ENV="development"
PORT=5000

# MongoDB Database URL (Prisma connection)
DATABASE_URL="mongodb+srv://<username>:<password>@cluster0.xxx.mongodb.net/tuitioni_db"

# JWT Secrets
JWT_SECRET="your_jwt_secret"
EXPIRES_IN="7d"
REFRESH_TOKEN_SECRET="your_refresh_secret"
REFRESH_TOKEN_EXPIRES_IN="30d"
RESET_PASS_TOKEN="your_reset_secret"
RESET_PASS_TOKEN_EXPIRES_IN="15m"
RESET_PASS_LINK="http://localhost:3000/reset-password"

# Stripe Configurations
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."

# Email Configurations (Nodemailer / SMTP)
EMAIL="your_email@gmail.com"
APP_PASS="your_gmail_app_password"

# Brevo Mail API (Alternative)
BREVO_API_KEY="xkeysib-..."
BREVO_EMAIL="sender@domain.com"
BREVO_SENDER_NAME="Tuitioni Platform"

# Object Storage (DigitalOcean Spaces / AWS S3)
DO_SPACE_ENDPOINT="https://nyc3.digitaloceanspaces.com"
DO_SPACE_ORIGIN_ENDPOINT="https://your-bucket-name.nyc3.cdn.digitaloceanspaces.com"
DO_SPACE_ACCESS_KEY="your_access_key"
DO_SPACE_SECRET_KEY="your_secret_key"
DO_SPACE_BUCKET="your-bucket-name"
```

---

## 📥 Getting Started

### 1. Clone & Install Dependencies
```bash
git clone <repository-url>
cd tuitioni
npm install
```

### 2. Generate Prisma Client
Since MongoDB is used as the database provider, run the following to pull/sync the schema and build the TypeScript client:
```bash
npx prisma generate
```

### 3. Run the Development Server
```bash
npm run dev
```
The server will start listening at `http://localhost:5000` (or the configured `PORT`).

### 4. Build for Production
To transpile TypeScript to JavaScript:
```bash
npm run build
npm start
```

---

## 📁 Project Structure

```text
src/
├── app.ts                 # Express application setup, middlewares, and root routing
├── server.ts              # Server startup script, HTTP server, and WebSocket bindings
├── config/                # Environment variables and configuration logic
├── errors/                # Global API error boundary & custom error handlers
├── helpars/               # Helper utilities (S3 uploaders, websocket setup, token generators)
├── interfaces/            # Custom TypeScript types and interfaces
├── shared/                # Shared utilities, logging, response builders
└── app/
    ├── db/                # DB clients and connections
    ├── middlewares/       # Authentication, file upload, request validations, error handlers
    ├── routes/            # Main entry point for API routing v1
    └── modules/           # Module-based business logic (Controller, Service, Routes, Validation)
        ├── Auth/          # Login, OTP, Resets, Delete Account
        ├── User/          # Registration, profile management
        ├── tutor/         # Tutor-specific dashboards, details, metrics
        ├── findTutorAndBooking/ # Tutor searching, filters, and booking requests
        ├── Chat/          # Message rooms, real-time message routing
        ├── chatImages/    # Uploading image files in conversations
        ├── Payment/       # Stripe integrations and invoicing
        ├── Notification/  # FCM and web notification dispatches
        └── Review/        # Reviews and feedback logs
```

---

## 🔌 API Endpoints Reference

All routes are prefixed with `/api/v1`.

### 🔑 Authentication (`/auth`)
* `POST /auth/login` - Authenticate user and return tokens
* `POST /auth/logout` - Invalidate session cookies/tokens
* `PUT /auth/change-password` - Update account password (authenticated)
* `POST /auth/forgot-password` - Request a password reset OTP
* `POST /auth/resend-otp` - Resend verification OTP code
* `POST /auth/verify-otp` - Verify the OTP code
* `POST /auth/reset-password` - Change password using verification token
* `DELETE /auth/delete-account` - Delete current user account (authenticated)

### 👤 User Profiles (`/users`)
* `POST /users/register` - Create a new user profile
* `GET /users/get-me` - Get profile info of the logged-in user
* `PATCH /users/update-profile` - Update user avatar, bio, and fields (supports file upload)
* `POST /users/demo-class` - Upload tutor demo class video file
* `DELETE /users/delete-account` - Delete user account

### 🎓 Tutors & Bookings (`/tutor-and-booking` & `/tutors`)
* `GET /tutor-and-booking/tutors` - List all tutors
* `GET /tutor-and-booking/tutors-filter` - Search and filter tutors by subject, rating, price, etc.
* `GET /tutor-and-booking/tutor/:id` - Fetch details of a single tutor by ID
* `POST /tutor-and-booking/booking` - Request a new tutor booking session
* `GET /tutor-and-booking/daily-schedule` - Fetch booking schedules for the day
* `GET /tutor-and-booking/booking-requests` - View pending booking requests (tutors)
* `PUT /tutor-and-booking/booking/:bookingId` - Accept or reject a booking request
* `GET /tutor-and-booking/accepted-booking` - View accepted booking calendar list
* `GET /tutors/stats` - Fetch statistics for the tutor dashboard

### 💬 Chat & Private Messaging (`/chats` & `/chat-images`)
* `POST /chats` - Start a room/send a text message
* `GET /chats` - Retrieve recent active message rooms
* `GET /chats/:roomId` - Fetch messaging history within a room
* `PUT /chats/:messageId` - Edit or mark message as read
* `DELETE /chats/:messageId` - Delete a specific message
* `POST /chat-images` - Upload images inside chats

### 💳 Payments (`/payments`)
* `POST /payments` - Create Stripe Checkout session / price calculation
* `GET /payments/get-all-payments` - List all transactions (Admin only)
* `GET /payments/get-payment/:id` - Details of a single transaction
* `GET /payments/my-payments` - Get transaction history of the authenticated user

### 🔔 Notifications (`/notifications`)
* `GET /notifications` - Retrieve all user notifications
* `POST /notifications/send` - Send notification payload to another user
* `PUT /notifications/:id` - Mark a single notification as read
* `DELETE /notifications` - Clean up or clear user notifications

### ⭐ Reviews (`/reviews`)
* `POST /reviews` - Submit feedback and star ratings for a tutor session

### 🛡️ Admin Panels (`/admins`)
* `GET /admins/all-users` - Fetch list of all system users
* `GET /admins/tutor-request` - View pending applications to become tutors
* `GET /admins/stats` - Platform stats and analytics dashboard
* `GET /admins/warning-tutors` - Fetch warnings log and status reports

---

## 🔌 WebSockets (Socket.io) Events
The platform utilizes WebSockets for real-time messaging, status sync, and notifications. Below are some primary events:

- `connection`: Fired when a client connects. Updates `isOnline` in database.
- `join-room`: Fired to join a private room.
- `send-message`: Emits messages to specific room channels.
- `receive-message`: Clients listen to this event to receive messages in real time.
- `notification`: Emits immediate system notifications to active web users.
- `disconnect`: Fired when a client disconnects. Resets online flags.

---

## 📜 License
This project is licensed under the **ISC License**.
