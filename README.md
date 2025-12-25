# Courier & Parcel Management System (MERN)

A production-ready MERN application with clean architecture:
- Roles: Admin, Agent, Customer
- JWT Auth, Role-based access
- Parcel booking, assignment, status updates
- Real-time updates via Socket.IO
- Maps integration (Google Maps)
- Analytics & Reports (CSV/PDF)
- i18n (English/Bengali)

## Project Structure

- backend/
  - src/
    - config/ (db, logger)
    - models/ (User, Parcel)
    - middlewares/ (auth, errorHandler)
    - controllers/ (auth, parcel)
    - routes/ (auth, parcel, admin, agent)
    - sockets/
    - utils/ (qrcode, report)
  - docs/api.md
  - .env.example
- frontend/
  - src/ (App, pages, components, api, context, i18n)
  - .env.example

## Prerequisites
- Node.js LTS
- MongoDB
- Google Maps API key (Frontend)

## Setup

1) Backend
- Copy backend/.env  fill values
- Install packages:


2) Frontend
- Copy frontend/.env and fill values

- Install packages:

- Run development:

Default URLs:
- Backend: http://localhost:5000
- Frontend: http://localhost:5173

## Notes
- Use Admin role to access reports and analytics
- Use Agent role to update parcel status
- Customers can create bookings and track their parcels
