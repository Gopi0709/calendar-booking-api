# Backend Calendar Booking API

A backend calendar booking service built using **Node.js, Express, PostgreSQL, and Sequelize**.  
This application allows users to schedule meetings while strictly preventing overlapping time slots.

This project was developed as part of the **Kraftshala Backend Assignment**.

---

## 🚀 Features

- User management (create and fetch users)
- Meeting scheduling with CRUD operations
- Strict prevention of overlapping meetings (per user)
- Filter meetings by user and date range
- Proper validation and RESTful HTTP status codes
- Clean modular architecture

---

## 🛠 Tech Stack

- **Node.js**
- **Express.js**
- **PostgreSQL**
- **Sequelize ORM**
- **Sequelize CLI (Migrations)**

---

## 📂 Project Structure

src/
├─ modules/
│ ├─ user/
│ │ ├─ model/
│ │ ├─ service/
│ │ ├─ interface/
│ │ └─ routes/
│ └─ meeting/
│ ├─ model/
│ ├─ service/
│ ├─ interface/
│ └─ routes/
├─ config/
│ ├─ database.js
│ └─ associations.js
├─ app.js
└─ server.js



---

## ⚙️ Setup Instructions (Local)

### 1️⃣ Clone the repository
```bash
git clone https://github.com/Gopi0709/calendar-booking-api.git
cd calendar-booking-api

2️⃣ Install dependencies
npm install

3️⃣ Create .env file in root directory
PORT=3000
DB_URL=postgres://postgres:YOUR_PASSWORD@localhost:5432/calendar_db

4️⃣ Run database migrations
npx sequelize-cli db:migrate

5️⃣ Start the server
npm run dev


Server will start at:

http://localhost:3000

🔗 API Endpoints
Users

POST /users → Create a user

GET /users/:id → Get user by ID

Meetings

POST /meetings → Create meeting (conflict check enforced)

GET /meetings → List meetings (filters supported)

GET /meetings/:id → Get meeting by ID

PUT /meetings/:id → Update meeting (conflict check enforced)

DELETE /meetings/:id → Delete meeting

🚫 Meeting Conflict Rule

A meeting cannot overlap with another meeting for the same user.

Conflict exists if:

existing.startTime < new.endTime
AND
existing.endTime > new.startTime


If a conflict is detected:

HTTP Status: 400 Bad Request

Message: "Time slot already booked"

🧪 Testing

All APIs were tested using Postman:

User creation

Meeting creation

Overlapping meeting rejection

Update conflict validation

Delete meeting verification

📌 Notes

All timestamps are stored in UTC

Conflict validation is applied on both create and update

Foreign key constraints ensure data integrity

Back-to-back meetings are allowed