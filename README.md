# InternHub - The Ultimate Internship Portal 🎓✨

InternHub is a premium, full-stack web application designed to bridge the gap between ambitious students and world-class companies. It provides a seamless, transparent, and intelligent platform for students to find, apply, and track their dream internships.

## 🌟 Key Features

*   **Intelligent AI Resume Analysis:** Upload your resume (PDF) and let our Gemini-powered AI automatically extract your top skills, keywords, and strengths to build your profile instantly!
*   **Dynamic Skill Match Score:** Choose your target internship role (e.g., Frontend Developer, Data Analyst, Product Design) and watch the interactive match meter calculate how well your skills align with industry requirements in real-time.
*   **Premium Glassmorphic UI:** A visually stunning, responsive interface built with modern web design aesthetics, featuring starry night gradients, smooth animations, and a polished dark-mode feel.
*   **Centralized Student Dashboard:** Track your applications, manage your skills, and save your favorite internships all from one powerful command center.
*   **Interview Preparation Hub:** Access mock resources, video templates, and interview mastery tools.
*   **Fully Responsive:** Perfect experience across mobile, tablet, and desktop devices.

## 🛠️ Technology Stack

**Frontend:**
*   React.js (Vite)
*   Vanilla CSS (Modern Glassmorphism)
*   React Router (SPA Navigation)
*   Axios

**Backend:**
*   Node.js & Express
*   MongoDB (Mongoose)
*   Google Gemini AI SDK (for Resume Analysis)
*   JWT Authentication & bcryptjs

## 🚀 Getting Started (Local Development)

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) and [MongoDB](https://www.mongodb.com/) installed on your machine.

### 1. Clone the repository
```bash
git clone https://github.com/anjali100567/internhub.git
cd internhub
```

### 2. Setup the Backend
Open a terminal and navigate to the backend folder:
```bash
cd backend
npm install
```
Create a `.env` file in the `backend` folder with the following keys:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
GEMINI_API_KEY=your_gemini_api_key
CLIENT_URL=http://localhost:5173
```
Start the backend server:
```bash
npm run dev
```

### 3. Setup the Frontend
Open a new terminal and navigate to the frontend folder:
```bash
cd frontend
npm install
```
Start the frontend development server:
```bash
npm run dev
```
Your app should now be running! Open your browser and navigate to `http://localhost:5173`.

## 🌐 Deployment Ready
The codebase is fully configured for production!
*   **Frontend** uses environment variables (`VITE_API_URL`) and includes a `vercel.json` for easy deployment to Vercel.
*   **Backend** has robust dynamic CORS policies configured for hosting on platforms like Render or Railway.

## 🤝 Contributing
Contributions, issues, and feature requests are welcome!

## 📝 License
This project is licensed under the MIT License.
