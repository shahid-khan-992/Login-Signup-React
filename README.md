# Login & Signup – Authentication Flow

A complete front-end authentication flow in React: sign up, log in, reset your password and visit pages that only logged-in users can see.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20Site-5B4CF0?style=for-the-badge&logo=githubpages&logoColor=white)](https://shahid-khan-992.github.io/Login-Signup-React/)

![Login & Signup – Authentication Flow preview](./screenshot.png)

## ✨ Features

- **Sign up:** creates a user through a REST API (MockAPI)
- **Log in:** checks the email and password against saved users
- **Forgot / reset password:** updates the password with a `PUT` request
- **Protected routes:** Home, About and Service pages redirect to login when you are signed out
- Login state kept in `localStorage`, navbar shown only after login, and toast messages

## 📚 What this project covers

- Protected routes with React Router
- Form handling with controlled inputs
- Persisting login state with `localStorage`

## 🛠️ Tech stack

![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB) ![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black) ![React Router](https://img.shields.io/badge/React%20Router-CA4245?style=flat-square&logo=reactrouter&logoColor=white) ![React Hot Toast](https://img.shields.io/badge/React%20Hot%20Toast-FF6B6B?style=flat-square&logo=react&logoColor=white) ![MockAPI](https://img.shields.io/badge/MockAPI-2C3E50?style=flat-square&logo=mockserviceworker&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)

## 🚀 Run locally

```bash
git clone https://github.com/shahid-khan-992/Login-Signup-React.git
cd Login-Signup-React
npm install
npm run dev
```

Then open the local URL that Vite prints (usually http://localhost:5173).

## 👤 Author

**Shahid Ayyub** – UI Developer / Front-End Web Designer

[GitHub](https://github.com/shahid-khan-992) · [LinkedIn](https://www.linkedin.com/in/shahid-khan-843baa317)
