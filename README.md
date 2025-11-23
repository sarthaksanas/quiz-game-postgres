# 🌍 Country Flag Quiz (Node.js + Express + PostgreSQL)

A simple web-based quiz game built using **Node.js**, **Express**, and **PostgreSQL**.  
The game shows a **country flag** and asks the user to guess the country name.  
If correct → score increases.  
If wrong → game over.

This project was created to practice and solidify PostgreSQL concepts.

---

## 🚀 Features
- Shows a random country flag
- User guesses the country name
- Scores are calculated
- Game stops on wrong answer
- Clean UI and simple gameplay
- PostgreSQL database used for storing flag data

---

## 🛠 Tech Stack
- **Backend:** Node.js, Express.js  
- **Database:** PostgreSQL  
- **Frontend:** HTML, CSS, JavaScript  

---

## 📦 Installation & Setup

### 1️⃣ Clone the repository
```bash
git clone https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
cd YOUR-REPO-NAME

2️⃣ Install dependencies
npm install

3️⃣ Configure Environment Variables

Create a .env file:

DATABASE_URL=postgres://username:password@localhost:5432/yourdbname
PORT=3000

4️⃣ Start the server
npm start


Your app will run on:

http://localhost:3000

🗄 Database Structure

Table example:

countries
--------------------------
id (int) PRIMARY KEY
name (text)
flag (emoji/text)