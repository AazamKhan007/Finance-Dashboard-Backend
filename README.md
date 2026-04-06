# Finance Data Processing and Access Control Backend

## Overview

This project is a backend system for a **Finance Dashboard Application** that supports **role-based access control**, **financial record management**, and **analytics APIs**.

The system is designed to demonstrate strong backend fundamentals including:

* Clean API design
* Proper data modeling
* Role-based authorization
* Aggregation logic
* Validation and error handling

---

## Objective

To build a backend system that:

* Manages users with different roles
* Handles financial records (income/expenses)
* Provides summary-level analytics
* Enforces strict role-based access control

---

## Tech Stack

* **Node.js**
* **Express.js**
* **MongoDB (Mongoose)**
* **JWT Authentication**
* **Joi (Validation)**

---

## 🌐 Live API
https://finance-dashboard-backend-mwcb.onrender.com/

## Project Structure

```
/controllers
/models
/routes
/middleware
/validators
/config
server.js
```

---

## User Roles & Permissions

| Role    | Dashboard | View Records | Create/Update/Delete | Manage Users |
| ------- | --------- | ------------ | -------------------- | ------------ |
| Viewer  | ✅        | ❌           | ❌                   | ❌           |
| Analyst | ✅        | ✅           | ❌                   | ❌           |
| Admin   | ✅        | ✅           | ✅                   | ✅           |

---

## Authentication

* JWT-based authentication
* Secure login and registration
* Role included in token
* Inactive users are blocked

---

## User Management APIs

* `POST /api/auth/register` → Register user
* `POST /api/auth/login` → Login
* `GET /api/users` → Get all users (Admin only)
* `PATCH /api/users/:id` → Update role/status (Admin only)

---

## Financial Records APIs

* `POST /api/records` → Create record (Admin only)
* `GET /api/records` → Get records (Admin & Analyst)
* `PATCH /api/records/:id` → Update record (Admin only)
* `DELETE /api/records/:id` → Delete record (Admin only)

### Features

* Filtering (type, category, date)
* Pagination
* Search (category, notes)

---

## Dashboard APIs

* `GET /api/dashboard/summary`
* `GET /api/dashboard/categories`
* `GET /api/dashboard/recent`
* `GET /api/dashboard/trends`

### Provides:

* Total income
* Total expenses
* Net balance
* Category-wise totals
* Recent activity
* Monthly trends

Dashboard shows **global system data for all roles**

---

## Access Control

* Implemented using middleware:

  * `protect` → authentication
  * `authorizeRoles` → role-based access

* Strict enforcement:

  * Viewer → dashboard only
  * Analyst → read access
  * Admin → full control

---

## Validation & Error Handling

* Joi-based schema validation
* Centralized error handling middleware
* Proper HTTP status codes:

  * 400 → Bad Request
  * 401 → Unauthorized
  * 403 → Forbidden
  * 404 → Not Found
  * 500 → Server Error

---

## Data Modeling

### User Schema

* name
* email (unique)
* password (hashed)
* role (viewer / analyst / admin)
* status (active / inactive)

### Financial Record Schema

* amount
* type (income / expense)
* category
* date
* notes
* createdBy (reference)

---

## Optional Enhancements Implemented

* JWT Authentication 
* Pagination 
* Search functionality 
* Aggregation (trends & analytics) 

---

## Testing

Tested using:

* Postman / Hoppscotch

### Role Testing:

* Viewer → only dashboard
* Analyst → dashboard + records
* Admin → full access

## Demo Credentials

### Admin
Email: admin@test.com  
Password: 123456  

### Analyst
Email: analyst@test.com  
Password: 123456  

### Viewer
Email: viewer@test.com  
Password: 123456  


## How to Test APIs

Use Postman or Hoppscotch.

1. Login using credentials to get JWT token
2. Add token in header:

Authorization: Bearer <your_token>

3. Test APIs based on role:

### Login
POST /api/auth/login

{
  "email": "admin@test.com",
  "password": "123456"
}

---

### Get Dashboard
GET /api/dashboard/summary

---

### Get Records (Analyst/Admin only)
GET /api/records

---

### Create Record (Admin only)
POST /api/records

---

## Design Decisions

* Dashboard data is global (system-wide insights)
* Records are restricted based on role
* Strict RBAC implemented as per requirements
* Clean separation of concerns maintained

---

## Setup Instructions

```bash
git clone <repo-url>
cd project
npm install
```

Create `.env` file:

```
PORT=5000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret
```

Run server:

```bash
npm run dev
```

---

## Conclusion

This project demonstrates:

* Clean backend architecture
* Strong role-based access control
* Efficient data handling and aggregation
* Real-world API design practices

---

## Author

**Aazam Shahid Khan**
