# 🎯 InterviewAI

An AI-powered mock interview platform that helps users prepare for technical interviews through personalized interview sessions, AI-generated questions, and detailed performance feedback.

## 🚀 Overview

InterviewAI simulates real technical interviews by generating questions based on the user's target role, experience level, and job description. After completing an interview, users receive AI-powered feedback, ratings, strengths, weaknesses, and improvement suggestions to help them improve their interview performance.

The application is built as a full-stack project with a React frontend and a Spring Boot backend, secured using JWT authentication and integrated with a Large Language Model (LLM) for intelligent question generation and answer evaluation.

---

## ✨ Features

* User Registration & Login with JWT Authentication
* Secure Spring Security integration
* Create customized mock interviews
* AI-generated interview questions
* Answer questions within the interview session
* AI-powered answer evaluation
* Overall interview rating and detailed feedback
* Interview history
* Retake previous interviews
* View previous interview feedback
* Responsive and modern user interface

---

## 🛠️ Tech Stack

### Frontend

* React.js
* Vite
* JavaScript (ES6+)
* HTML5
* CSS3

### Backend

* Java
* Spring Boot
* Spring Security
* Spring Data JPA
* Hibernate
* Maven

### Database

* MySQL

### AI Integration

* Google Gemini API

### Authentication

* JWT (JSON Web Tokens)

### Tools

* Git
* GitHub
* Postman

---

## 📂 Project Structure

```text
InterviewAI/
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── src/
│   ├── pom.xml
│   └── ...
│
├── screenshots/
└── README.md
```

---

## 📸 Screenshots

Add your application screenshots here.

* Landing Page
![Landing Page](screenshots/LandingPage.png)
![Dashboard Page](screenshots/Dashboard.png)
![Interview Page](screenshots/InterviewScreen.png)
![Feedback Page](screenshots/Feedback.png)
* Login
![Login Page](screenshots/LoginPage.png)

* Dashboard
![Dashboard Page](screenshots/Dashboard.png)

* Interview Setup
![InterviewSetup Page](screenshots/InterviewSetup.png)

* Interview Screen
![Interview Page](screenshots/InterviewScreen.png)

* Feedback Screen
![Feedback Page](screenshots/Feedback.png)

* Interview History
![InterviewHistory Page](screenshots/InterviewHistory.png)


---

## ⚙️ Installation

### Clone the repository

```bash
git clone https://github.com/HarshTalreja1/Interview-AI.git
cd Interview-AI
```

### Backend Setup

```bash
cd backend
```

Configure your `application.properties` with your database credentials and Gemini API key.

---

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Create a `.env` file:

```env
VITE_API_BASE_URL=http://localhost:8080/api
```

---

## 🔑 Environment Variables

### Backend(application.properties)

```properties
spring.datasource.url=
spring.datasource.username=
spring.datasource.password=

spring.jpa.hibernate.ddl-auto=
spring.jpa.show-sql=
spring.jpa.properties.hibernate.format_sql=

jwt.secret=
jwt.expiration=

gemini.api.key=
```

### Frontend

```env
VITE_API_BASE_URL=http://localhost:8080/api
```

---

## 🧠 How It Works

1. User signs in securely using JWT authentication.
2. User enters the job title, years of experience, job description, and the number of interview questions.
3. The backend sends the interview configuration to the AI model.
4. The AI generates personalized interview questions.
5. The user answers each question.
6. Responses are analyzed by the AI.
7. The platform generates detailed feedback, ratings, strengths, weaknesses, and improvement suggestions.
8. The completed interview is stored in the user's interview history for future review or retakes.

---

## 🔮 Future Improvements

* Voice-based interviews
* Webcam proctoring
* Timer for each question
* Resume-based interview generation
* Company-specific interview preparation
* Coding interview support
* Analytics dashboard
* Export interview reports as PDF

---

## 👨‍💻 Author

**Harsh Talreja**

If you found this project helpful, consider giving it a ⭐ on GitHub.
