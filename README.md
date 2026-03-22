# SparkLoop - AI Study Assistant Fullstack App

## ✅ Features
**Auth & Core:**
- Landing (`index.html`), Contact, Login, Signup
- Node.js/Express + SQLite + JWT/Bcrypt auth

**🤖 ML Study Dashboard (`dashboard.html`):**
- 💡 Idea Solver: Input idea → ML solutions + 7-day study plan
- 📚 Daily Planner: Topic → personalized schedule
- ⏱️ Performance Tracker: Timer + session analysis + alarms
- 🎯 ML Prediction: TensorFlow.js model predicts success probability (hours + consistency)

## 🚀 Run
```
cd "C:\Users\Sande\Desktop\SparkLoop"
npm install
npm start
```
1. Signup/Login → Dashboard
2. Use Idea Solver/Timer/ML predictor
3. Backend APIs + client ML working

**Use dashboard-fixed.html (template literal issues fixed). TensorFlow.js CDN. Run npm start!**

## 🚀 Quick Start

1. **Open terminal** in `C:\Users\Sande\Desktop\SparkLoop`
2. **Install dependencies**:
   ```
   npm install
   ```
3. **Start server**:
   ```
   npm start
   ```
   (Server runs on `http://localhost:3000`)

4. **Test the app**:
   - Visit `http://localhost:3000` → Landing page
   - Click **Signup** → Create account (e.g., test@example.com, password123)
   - Click **Login** → Login with credentials
   - Token stored in localStorage

## 🗄️ Database
- File: `sparkloop.db` (auto-created)
- Table: `users` (id, name, email, password, created_at)

## 📱 Frontend Features
- Responsive dark theme matching original SparkLoop design
- Navbar links between pages
- Form validation
- API integration with error handling
- LocalStorage for JWT token

## 🔧 Development
```
npm run dev  # With nodemon auto-restart
```

**Project ready! Fullstack auth system complete with frontend, backend, and database.**
