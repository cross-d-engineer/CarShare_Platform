# 🚗 CarShare – Serverless Vehicle Rental Platform

## 📌 Overview

CarShare is a **serverless vehicle rental marketplace** I built on AWS that allows users to list privately owned vehicles, browse available options, and create bookings with real-time availability validation and conflict detection.

This project demonstrates **production-grade backend design**, cloud-native architecture, and cost-efficient engineering aligned with real-world SaaS systems.

---

## ✨ Core Features

* 🔐 User authentication & role-based access
* 🚘 Vehicle listing + admin approval workflow
* 🔍 Public vehicle search (filtering + pagination)
* 📅 Booking system with **date conflict detection**
* 🗓 Availability calendar API
* 📖 User booking history
* ❌ Booking cancellation (soft delete)

---

## 🖼 Architecture Diagram

![Architecture Diagram](./images/architecture.png)

---

## 📸 Sample UI

> 🚧 Coming soon

---

## ☁️ AWS Services Used

* Lambda (Compute)
* API Gateway (HTTP API)
* DynamoDB (NoSQL Database)
* Cognito (Authentication & Authorization)
* CloudWatch (Logging & Monitoring)

---

## 🗄 Database Design

### Vehicles Table

* PK: `vehicleId`
* Stores vehicle metadata + approval status

### Bookings Table

* PK: `vehicleId`
* SK: `bookingStart`

### GSI: `user-bookings-index`

* PK: `userId`
* SK: `bookingStart`

✔ Enables efficient user booking queries

---

## 🧠 Key Engineering Decisions

### Serverless First

* Reduced cost and operational overhead
* Fully aligned with AWS Free Tier

### DynamoDB over RDS

* Eliminated connection management
* Better scalability for event-driven workloads

### Composite Key Design

* Enables efficient booking queries per vehicle

### GSI for User Access Patterns

* Supports "get all bookings by user" efficiently

### Soft Delete Strategy

* Preserves history for audit and analytics

### Monolithic Lambda (MVP)

* Faster development and iteration

---

## ⚠️ Constraints & Solutions

| Constraint            | Solution                       |
| --------------------- | ------------------------------ |
| Free tier budget      | Fully serverless architecture  |
| OAuth complexity      | Used Cognito Managed Login     |
| Booking conflicts     | Implemented date overlap logic |
| DynamoDB query limits | Introduced GSI                 |
| Decimal serialization | Built conversion helper        |

---

## 🐞 Issues Encountered & Fixes

| Issue                     | Resolution                          |
| ------------------------- | ----------------------------------- |
| Blank Hosted UI           | Switched to Managed Login           |
| invalid_client error      | Recreated app client without secret |
| Missing admin role        | Re-authenticated user               |
| Lambda 500 (Decimal)      | Added serialization helper          |
| Booking not freeing dates | Ignored CANCELLED status            |

---

## 🔌 API Overview

* `GET /vehicles/search`
* `POST /vehicles`
* `POST /vehicles/{vehicleId}/approve`
* `GET /vehicles/{vehicleId}/availability`
* `POST /bookings`
* `GET /users/me/bookings`
* `DELETE /bookings/{vehicleId}/{bookingStart}`

---

## 🛠 Current Work Bench

### Product Enhancements

* Booking lifecycle (PENDING → CONFIRMED)
* Payment integration
* Calendar UI
* Notifications
* Admin dashboard

### DevOps Enhancements

* Infrastructure as Code (Terraform)
* CI/CD pipeline (GitHub Actions)
* Automated deployments

---

## 🚀 Future Improvements

### AI Enhancements

* Vehicle recommendation engine
* AI booking assistant
* Dynamic pricing

---

## 📌 Conclusion

CarShare demonstrates my ability to design and build a **modern, serverless, cloud-native application** with real-world backend patterns including authentication, booking systems, and scalable API design — while maintaining a strong focus on cost efficiency and production readiness.
