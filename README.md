# 🎓 Student Management System

![Typing SVG](https://readme-typing-svg.herokuapp.com?font=Fira+Code&weight=700&size=25&pause=1000&color=2563EB&center=true&vCenter=true&width=750&lines=Student+Management+System%3BRegister+%7C+Search+%7C+Update+%7C+Delete%3BBuilt+with+React.js+%2B+Vite)

<p align="center">

**A modern, responsive and user-friendly student registration and management application built with React.js and Vite.**

Developed as part of the **Week 2 Internship Assignment**.

</p>

![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-Build_Tool-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![CSS3](https://img.shields.io/badge/CSS3-Styling-1572B6?style=for-the-badge&logo=css3&logoColor=white)

![Status](https://img.shields.io/badge/Status-Completed-success?style=flat-square)
![Storage](https://img.shields.io/badge/Storage-LocalStorage-orange?style=flat-square)
![Responsive](https://img.shields.io/badge/Responsive-Yes-blue?style=flat-square)
![Backend](https://img.shields.io/badge/Backend-Not_Required-lightgrey?style=flat-square)

---

## 🌟 Overview

The **Student Management System (SMS)** is a lightweight frontend application designed to simplify student registration and record management.

Users can register students, view all records, search for specific students, edit existing information, and delete records through a clean and intuitive interface.

All student information is automatically stored in the browser's **LocalStorage**, allowing records to persist even after refreshing or reopening the application.

## 🚀 Features

| Feature | Description |
|:---|:---|
| 📝 Student Registration | Register students with personal and academic details. |
| 📋 Student Records | View all registered students in an organized table. |
| 🔍 Smart Search | Search by student name, ID, or email instantly. |
| ✏️ Edit Records | Update existing student information. |
| 🗑️ Delete Records | Remove records with confirmation. |
| 🛡️ Duplicate Protection | Prevent duplicate student IDs. |
| ✅ Form Validation | Validate required fields and input formats. |
| 💾 LocalStorage | Automatically save records in the browser. |
| 📱 Responsive UI | Supports desktops, tablets, and mobile devices. |
| 🔔 Feedback Messages | Display success notifications and validation errors. |

## 🛠️ Technology Stack

![React](https://skillicons.dev/icons?i=react)
![Vite](https://skillicons.dev/icons?i=vite)
![JavaScript](https://skillicons.dev/icons?i=js)
![HTML5](https://skillicons.dev/icons?i=html)
![CSS3](https://skillicons.dev/icons?i=css)
![Git](https://skillicons.dev/icons?i=git)
![GitHub](https://skillicons.dev/icons?i=github)
![VS Code](https://skillicons.dev/icons?i=vscode)

| Technology | Purpose |
|:---|:---|
| React.js 18 | Frontend development |
| Vite | Development server and build tool |
| JavaScript ES6+ | Application logic |
| HTML5 | Application structure |
| CSS3 | Responsive styling |
| React Hooks | State and lifecycle management |
| LocalStorage | Browser-based data persistence |

## 📸 Application Preview

**Student Management Dashboard**

> Add your actual application screenshot to `screenshots/dashboard.png` and display it below.

<!-- Uncomment after adding screenshots/dashboard.png -->
<!-- ![Student Management Dashboard](screenshots/dashboard.png) -->

## 📂 Project Structure

```text
student-management-app/
│
├── public/
│   └── favicon.svg
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── StudentForm.jsx
│   │   └── StudentList.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## ⚙️ Installation & Setup

### Prerequisites

- Node.js 18 or newer
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR-USERNAME/student-management-app.git
```

### 2. Navigate to the Project

```bash
cd student-management-app
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start Development Server

```bash
npm run dev
```

### 5. Open the Application

Visit:

```text
http://localhost:5173
```

🎉 **Your Student Management System is ready!**

## 🏗️ Production Build

Generate an optimized production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

The production-ready files will be available inside the `dist/` directory.

## 📋 Student Registration Fields

| Field | Validation |
|:---|:---|
| Full Name | Required, minimum 3 characters, valid name characters |
| Student ID | Required, unique and case-insensitive |
| Email Address | Required, valid email format |
| Phone Number | Required, exactly 10 digits |
| Course | Required, selected from dropdown |
| Gender | Required, Male / Female / Other |
| Address | Required, minimum 5 characters |

## ⚛️ React Concepts Implemented

| Concept | Implementation |
|:---|:---|
| Functional Components | App, Navbar, StudentForm, StudentList |
| Props | Passing data and functions between components |
| useState | Managing application and form state |
| useEffect | LocalStorage synchronization and side effects |
| Event Handling | onClick, onChange, onSubmit |
| Conditional Rendering | Empty states, edit mode and feedback |
| CRUD Operations | Create, Read, Update and Delete |
| LocalStorage API | Persistent browser-based storage |

## 💾 Data Persistence

Student records are stored in browser LocalStorage using the key:

```javascript
sms-student-records
```

**Storage workflow:**

1. Existing records load when the application starts.
2. New student records are saved automatically.
3. Updated and deleted records are synchronized.
4. Records remain available after refreshing the browser.

### Reset Application Data

Open the browser developer console and execute:

```javascript
localStorage.removeItem('sms-student-records');
```

Refresh the application to start with an empty student list.

## 🎯 Learning Outcomes

- Building reusable React functional components.
- Managing state using React Hooks.
- Implementing complete CRUD operations.
- Handling forms and input validation.
- Passing data using component props.
- Working with browser LocalStorage.
- Developing responsive interfaces using CSS.
- Building React applications using Vite.

## 🔮 Future Enhancements

- [ ] Backend integration using Node.js and Express.
- [ ] Database integration using MongoDB or PostgreSQL.
- [ ] User authentication and role-based access.
- [ ] Export student records to CSV and PDF.
- [ ] Pagination and advanced filtering.
- [ ] Dashboard analytics and student statistics.
- [ ] Dark mode support.

---

## 👨‍💻 Developer

### Newton Adhikari

Computer Science & Engineering

[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/newtonadhikari)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/newtonadhikari)

---

<p align="center">

⭐ **If you find this project useful, consider giving it a star!**

**Built with ❤️ using React.js**

</p>

![Footer](https://capsule-render.vercel.app/api?type=waving&color=0:2563EB,100:06B6D4&height=120&section=footer)
