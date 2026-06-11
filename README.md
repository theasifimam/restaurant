# Mazlis Restaurant Monorepo

Welcome to the **Mazlis Restaurant Monorepo**, a premium dining, table booking, and pre-ordering ecosystem. This platform is designed to serve highway oasis retreats, city diners, and multi-location restaurant chains. It integrates an interactive seating floor plan, contact-free QR menu access, custom branch branding, administrative analytics, and a cross-platform mobile client into a single unified architecture.

---

## 🏗️ Monorepo Architecture

Organized as a workspace-based monorepo, the repository splits the application into logical boundaries:

- **[apps/web](file:///c:/desktopfolders/restaurant/apps/web)**: Premium Next.js consumer web application with dynamic style adaptation.
- **[apps/admin](file:///c:/desktopfolders/restaurant/apps/admin)**: Admin control center for managing orders, tables, menus, and banners.
- **[apps/mobile](file:///c:/desktopfolders/restaurant/apps/mobile)**: High-performance customer app built with Expo / React Native.
- **[server](file:///c:/desktopfolders/restaurant/server)**: Node.js, Express, & MongoDB REST API powering the entire ecosystem.

---

## ✨ Features Breakdown

### 1. 🪑 Interactive Seating Layout & Table Booking

Provides a room-mapping visual engine for reservations:

- **Interactive Floor Grid**: Displays physical dining arrangements across different sections, such as **Highway View Window Seats** (2-seaters), **Center Hall Dining** (4-seaters), and **Large Family Booths** (6-seaters).
- **Real-time Seating Availability**: Dynamic indicators showing **Available**, **Booked**, and **Selected** tables computed immediately based on target date and time.
- **Logistics & Driveway Planning**: Captures arrival time, guest counts, special requests, and customer vehicle types (_Car, Bus, Motorcycle, Truck, None_) to pre-allocate parking spaces.
- **Virtual Reservation Tickets**: Generates digital booking passes complete with booking reference, Table ID, arrival schedule, and checkout status.

### 2. 🍔 Pre-Ordering & Dine-In/Home Delivery

Bridges table booking with immediate food preparation:

- **On-The-Road Pre-ordering**: Enables highway travelers to book a table and pre-order their meals so food is served hot right when they pull over.
- **Flexible Cart System**: Fully functional Redux cart supporting quantity selectors, detailed price calculations, and product customization.
- **Standard Delivery & Checkout**: Conventional home delivery options with full billing address logs and digital payment gateways.

### 3. 📱 Contact-Free QR Menu Integration

Seamlessly bridges physical tables with digital ordering:

- Enables guests to scan dynamic QR codes on physical tables to access the catalog directly.
- Maps table orders straight to the kitchen dispatch queue on the admin panel, facilitating zero-contact ordering.

### 4. 🎨 Dynamic Multi-Restaurant Adaptation

The consumer web app instantly changes theme colorways and branding elements according to the selected branch:

- **Highway Haveli** _(Madhubani)_
- **Dilli Restaurant** _(Muria)_
- **Koyla Kabab** _(Laheriasarai)_
- **Flavours** _(Laheriasarai)_
- **Atithi Family Restaurant** _(Madhubani)_

### 5. 📊 Owner Command Center (Admin Dashboard)

A complete system to run the backend operations:

- **Analytics Overview**: Track gross revenue, order volume, daily bookings, and top products.
- **Order Fulfillment Console**: Control status flows of orders (_Placed, Processing, Shipped, Delivered, Cancelled_).
- **Reservation Desk**: Review incoming table bookings, verify payment statuses, and coordinate floor arrivals.
- **Catalog & Settings Manager**: Instantly add new dishes, toggle categories, upload promotional banners, and configure branch operational hours.

### 6. 🤳 Expo Mobile Companion App

- Native mobile client with custom dark/light theme options, horizontal catalog swiping, food detail overrides, and persistent profile state.

---

## 🛠️ Technology Stack

| Layer                       | Technologies                                                                                     |
| :-------------------------- | :----------------------------------------------------------------------------------------------- |
| **Monorepo Tools**          | Turborepo, NPM Workspaces                                                                        |
| **Frontend Web (Consumer)** | Next.js (App Router), Redux Toolkit, Framer Motion, TailwindCSS, Lucide Icons                    |
| **Frontend Web (Admin)**    | Next.js, Redux, Lucide React, Recharts                                                           |
| **Mobile Client**           | React Native, Expo, Expo Router, TypeScript                                                      |
| **Backend API**             | Node.js, Express, Mongoose, JSON Web Tokens (JWT), Nodemailer                                    |
| **Database**                | MongoDB                                                                                          |
| **Deployment**              | PM2 Process Manager (`ecosystem.config.js`), Standalone Next.js Build Script (`build-deploy.js`) |

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18.0.0 or higher)
- MongoDB (running locally or via Atlas)

### Setup Instructions

1.  **Clone the Repository & Install Dependencies**

    ```bash
    git clone <repository-url>
    cd restaurant
    npm install
    ```

2.  **Environment Variables**
    Create a `.env` file in the root directory and specify the configuration values. Reference the main `.env` layout:

    ```env
    MODE=development
    API_PORT=5000
    WEB_PORT=3000
    ADMIN_PORT=3001
    MONGODB_URI=mongodb://localhost:27017/Mazlis Restaurant
    JWT_ACCESS_SECRET=your_jwt_access_secret
    JWT_REFRESH_SECRET=your_jwt_refresh_secret
    JWT_ACCESS_EXPIRY=15m
    JWT_REFRESH_EXPIRY=7d
    OTP_EXPIRY_MINUTES=5
    COOKIE_EXPIRE_DAYS=30
    ```

3.  **Start Services in Development**
    Run all workspace apps concurrently (Server, Web, Admin) using the root script:

    ```bash
    npm run dev
    ```

    Alternatively, run individual workspaces using Turborepo filters:

    ```bash
    npx turbo run dev --filter=server
    npx turbo run dev --filter=web
    npx turbo run dev --filter=admin
    ```

4.  **Launch Mobile Client**
    ```bash
    cd apps/mobile
    npm run android   # For Android emulator/device
    npm run ios       # For iOS simulator
    npx expo start    # For Expo Go dashboard
    ```

---

## 📦 Deployment

The project features a automated pipeline to build web apps into Next.js standalone outputs:

1.  To build and bundle the admin dashboard and web applications:
    ```bash
    node build-deploy.js
    ```
    This generates standalone distributions inside the `./deploy` directory.
2.  Start the applications using PM2:
    ```bash
    pm2 start ecosystem.config.js
    ```
