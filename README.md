# Gemini App

A simple React web application that lets users ask questions and receive AI-generated responses, with built-in speech synthesis to read answers aloud.

<p align="left">
 <a href="https://nodejs.org/"><img alt="Node" src="https://img.shields.io/badge/Node.js-18%2B-339933?logo=node.js&logoColor=white"></a>
 <a href="https://reactjs.org/"><img alt="React" src="https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black"></a>
 <img alt="License" src="https://img.shields.io/badge/License-MIT-informational">
</p>

---

## ✨ Features

- Ask questions and get AI-powered responses 
- Listen to responses using the browser’s Speech Synthesis API 
- Stylish, animated UI with user and AI avatars 

---

## 🧰 Tech Stack

- **React** (functional components, hooks) 
- **Axios** (HTTP requests) 
- **CSS** (custom styling + simple animations) 
- **Browser Speech API** (`SpeechSynthesisUtterance`) 
- **Local assets** (avatar images)

---

## 🧠 How It Works

1. The user enters a question and clicks **Send**. 
2. The app sends a POST request to the backend at `http://localhost:3000/getResponse`. 
3. The AI’s response is displayed in the chat. 
4. Clicking **Speak** reads the last AI response aloud via speech synthesis.

> **Note:** The backend must implement `POST /getResponse` and return JSON like:
> ```json
> { "reply": "Your AI-generated response text here." }
> ```

---
## 📁 Folder Structure

gemini-app/
├─ src/
│ ├─ App.js # Main React component
│ ├─ App.css # Styling and animations
│ ├─ assets/
│ │ ├─ user.png # User avatar
│ │ └─ ai.png # AI avatar
│ └─ index.js
├─ package.json
├─ README.md
└─ …other standard React files

---

## ⚙️ Requirements

- Node.js and npm 
- Backend server running at **`http://localhost:3000`** with a **`POST /getResponse`** endpoint

---

## 🚀 Quick Start

```bash
# 1) Install dependencies
npm install

# 2) Start the app
npm starting
