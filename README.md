📝 Taskify-App

Taskify is a React-based Task Manager App that helps you organize your tasks efficiently. You can set priorities, due dates, track progress, and manage tasks with ease.
The app also comes with Firebase Authentication so users can securely sign up, log in, and log out.

🚀 Features

Add, edit, update, and delete tasks
Set priority levels: High / Medium / Low
Add due dates and get overdue alerts
Mark tasks as Complete / Incomplete
Auto-updating progress bar
Dark Mode / Light Mode toggle
Data stored in localStorage
Firebase Authentication (Sign Up / Login / Logout)
Responsive and user-friendly Bootstrap UI


📂 Project Structure

Taskify-App/
│── src/
│   ├── components/
│   │   ├── DateTime.js
│   │   └── Auth.js   # Firebase Authentication
│   ├── App.css
│   ├── Todo.js
│   ├── firebase-config.js
│   └── index.js
│── public/
│── package.json
│── README.md


🛠️ Built With

React.js (Hooks: useState, useEffect)
Bootstrap 5 (UI styling)
Firebase Authentication (user login/logout)
LocalStorage (task persistence)


⚡ Getting Started
Prerequisites
Node.js installed on your system
A Firebase account


Installation

1.Clone the repository
git clone https://github.com/your-username/taskify-app.git

2.Navigate to the project folder
cd taskify-app

3.Install dependencies
npm install

4.Setup Firebase

Go to Firebase Console

Create a new project and enable Authentication (Email/Password or Google, etc.)

Add your Firebase configuration inside firebase-config.js:

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-app.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-app.appspot.com",
  messagingSenderId: "your-messaging-id",
  appId: "your-app-id"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

5.Run the app
npm start


🔑 Authentication Features

👤 User Registration (Sign Up)
🔐 User Login
🚪 Logout functionality
🔄 Persistent authentication state



📸 Screenshots
✅ Light Mode
![Light Mode](https://github.com/user-attachments/assets/897d5731-12ad-4c62-89e1-a81638debf57)


🔑 Authentication
<img width="1297" height="582" alt="image" src="https://github.com/user-attachments/assets/839cfd75-bb4b-40c9-b7bd-963f18c27ec8" />



👩‍💻 Author
Developed by Sneha Rawat ✨


