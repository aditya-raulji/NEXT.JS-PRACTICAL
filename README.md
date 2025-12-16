# 🏨 Next.js Practical Projects

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-14.0-black?style=for-the-badge&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-18.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

**A collection of practical Next.js projects demonstrating routing and API development**

[Features](#-features) • [Installation](#-installation) • [Usage](#-usage) • [Project Structure](#-project-structure)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Project Structure](#-project-structure)
- [Installation](#-installation)
- [Usage](#-usage)
- [API Documentation](#-api-documentation)
- [Technologies](#-technologies)
- [Project Details](#-project-details)

---

## 🎯 Overview

This repository contains two practical Next.js projects that demonstrate core web development concepts:

- **Q1 - Hotel Routing System**: A frontend application showcasing Next.js routing with dynamic pages
- **Q2 - Booking API System**: A full-stack application demonstrating RESTful API development

Both projects are built with Next.js 14 and React 18, providing hands-on experience with modern web development practices.

---

## ✨ Features

### Q1 - Hotel Routing System
- ✅ **Dynamic Routing** - Hotel details pages with dynamic `[hotelId]` routes
- ✅ **Hotel Listing** - Browse available hotels with key information
- ✅ **Navigation** - Seamless navigation between pages using Next.js Link
- ✅ **Hotel Details** - Individual hotel pages with complete information

### Q2 - Booking API System
- ✅ **RESTful API** - Complete CRUD operations for hotel bookings
- ✅ **Create Bookings** - POST endpoint to create new bookings
- ✅ **Read Bookings** - GET endpoints to retrieve booking data
- ✅ **Delete Bookings** - DELETE endpoint to remove bookings
- ✅ **Interactive UI** - Frontend form to interact with the API

---

## 📁 Project Structure

```
NEXT.JS-PRACTICAL/
│
├── 📂 q1/                          # Hotel Routing Project
│   ├── 📂 pages/
│   │   ├── 📂 hotels/
│   │   │   ├── index.js            # Hotels listing page
│   │   │   └── [hotelId].js        # Dynamic hotel details page
│   │   └── index.js                # Home page
│   ├── package.json
│   └── package-lock.json
│
├── 📂 q2/                          # Booking API Project
│   ├── 📂 pages/
│   │   ├── 📂 api/
│   │   │   └── 📂 bookings/
│   │   │       ├── index.js        # GET & POST bookings
│   │   │       └── [bookingId].js  # GET & DELETE booking
│   │   └── index.js                # Booking management UI
│   ├── package.json
│   └── package-lock.json
│
└── README.md                       # This file
```

---

## 🚀 Installation

### Prerequisites

- **Node.js** (v16 or higher)
- **npm** (v7 or higher)

### Setup Instructions

1. **Clone the repository** (if applicable)
   ```bash
   git clone <repository-url>
   cd NEXT.JS-PRACTICAL
   ```

2. **Install dependencies for Q1 (Hotel Routing)**
   ```bash
   cd q1
   npm install
   ```

3. **Install dependencies for Q2 (Booking API)**
   ```bash
   cd ../q2
   npm install
   ```

---

## 💻 Usage

### Running Q1 - Hotel Routing System

```bash
cd q1
npm run dev
```

🌐 **Access the application**: Open [http://localhost:3000](http://localhost:3000)

**Available Routes:**
- `/` - Home page with navigation link
- `/hotels` - Hotels listing page
- `/hotels/[hotelId]` - Individual hotel details (e.g., `/hotels/1`)

### Running Q2 - Booking API System

```bash
cd q2
npm run dev
```

🌐 **Access the application**: Open [http://localhost:3000](http://localhost:3000)

**Available Routes:**
- `/` - Booking management interface
- `/api/bookings` - API endpoint for bookings
- `/api/bookings/[bookingId]` - API endpoint for specific booking

---

## 📚 API Documentation

### Q2 - Booking API Endpoints

#### Get All Bookings
```http
GET /api/bookings
```

**Response:**
```json
{
  "bookings": [
    {
      "id": "1",
      "hotelId": 1,
      "hotelName": "Grand Hotel",
      "guestName": "John Doe",
      "guestEmail": "john@example.com",
      "checkIn": "2024-12-01",
      "checkOut": "2024-12-05",
      "guests": 2,
      "totalPrice": 20000
    }
  ]
}
```

#### Create Booking
```http
POST /api/bookings
Content-Type: application/json
```

**Request Body:**
```json
{
  "hotelId": 1,
  "hotelName": "Grand Hotel",
  "guestName": "Jane Doe",
  "guestEmail": "jane@example.com",
  "checkIn": "2024-12-10",
  "checkOut": "2024-12-15",
  "guests": 2,
  "totalPrice": 25000
}
```

**Response:**
```json
{
  "booking": {
    "id": "2",
    "hotelId": 1,
    "hotelName": "Grand Hotel",
    ...
  }
}
```

#### Get Single Booking
```http
GET /api/bookings/[bookingId]
```

**Response:**
```json
{
  "booking": {
    "id": "1",
    "hotelId": 1,
    ...
  }
}
```

#### Delete Booking
```http
DELETE /api/bookings/[bookingId]
```

**Response:**
```json
{
  "message": "Deleted"
}
```

---

## 🛠 Technologies

### Core Technologies
- **Next.js 14.0** - React framework for production
- **React 18.2** - UI library
- **React DOM 18.2** - React rendering

### Development Tools
- **ESLint** - Code linting
- **Next.js ESLint Config** - Next.js specific linting rules

---

## 📖 Project Details

### Q1 - Hotel Routing System

This project demonstrates Next.js file-based routing system:

- **Static Routes**: Home page (`/`) and hotels listing (`/hotels`)
- **Dynamic Routes**: Hotel details page using `[hotelId]` dynamic segment
- **Navigation**: Using Next.js `Link` component for client-side navigation
- **Data**: Sample hotel data stored in component state

**Sample Hotels:**
- 🏨 Grand Hotel (Mumbai) - ₹5,000/night ⭐4.5
- 🏖️ Luxury Resort (Goa) - ₹8,000/night ⭐4.8
- 🌊 Beach View Hotel (Kerala) - ₹3,500/night ⭐4.2
- ⛰️ Mountain Retreat (Himachal) - ₹6,000/night ⭐4.7

### Q2 - Booking API System

This project demonstrates Next.js API routes:

- **API Routes**: Server-side API endpoints in `/pages/api` directory
- **CRUD Operations**: Create, Read, and Delete operations for bookings
- **Frontend Integration**: React form to interact with API endpoints
- **Data Management**: In-memory data storage (bookings array)

**Features:**
- Create new hotel bookings with guest information
- View all existing bookings
- Delete bookings by ID
- Form validation for required fields

---

## 🎨 Visual Overview

### Q1 - Routing Flow
```
Home Page (/)
    ↓
Hotels Listing (/hotels)
    ↓
Hotel Details (/hotels/[hotelId])
```

### Q2 - API Flow
```
Frontend Form
    ↓
POST /api/bookings → Create Booking
GET /api/bookings → List All Bookings
DELETE /api/bookings/[id] → Delete Booking
```

---

## 📝 Notes

- Both projects run independently on port 3000
- Q2 uses in-memory storage (data resets on server restart)
- All projects use Next.js 14 with App Router capabilities
- Projects are configured with ESLint for code quality

---

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements!

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<div align="center">

**Built with ❤️ using Next.js**


</div>
