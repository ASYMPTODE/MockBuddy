# 🎤 MockBuddy

MockBuddy – Your AI-powered interview prep buddy, built with Next.js, Firebase, TailwindCSS, and Vapi Voice Agents.

## 📑 Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Features](#features)
- [Getting Started](#getting-started)

## 🌟 Overview

MockBuddy is an AI-driven interview preparation platform that helps you practice and improve your skills with interactive, voice-based mock interviews.

Powered by Next.js for frontend + backend, styled with TailwindCSS, and secured with Firebase authentication, MockBuddy integrates Vapi Voice Agents and Google Gemini to deliver realistic interview simulations.

The platform provides a modern, smooth, and effective experience to boost your confidence before real job interviews.

## 🛠️ Tech Stack

- **Next.js** – Full-stack framework
- **Firebase** – Authentication & database
- **TailwindCSS** – Utility-first styling
- **Vapi AI** – Voice-based interview simulation
- **shadcn/ui** – Modern UI components
- **Google Gemini** – Generative AI responses
- **Zod** – Schema validation

## ⚡ Features

- ✨ Secure Auth – Sign up / login with Firebase email-password authentication.
- ✨ AI Interview Generator – Create mock interviews with Vapi voice agents + Google Gemini prompts.
- ✨ Real-time Feedback – Get instant AI evaluation, transcripts, and performance tips.
- ✨ Dedicated Interview Page – Simulated interview environment with voice + text feedback.
- ✨ Personal Dashboard – Manage, track, and revisit your interviews.
- ✨ Modern UI/UX – Built with TailwindCSS & shadcn for a polished experience.
- ✨ Responsive Design – Works seamlessly across mobile, tablet, and desktop.
- …and much more with reusable, scalable code structure.

## 🏃 Getting Started

### 🔧 Prerequisites

Make sure you have the following installed:

- Git
- Node.js
- npm

### 📥 Clone Repository

```powershell
git clone https://github.com/ASYMPTODE/MockBuddy.git
cd MockBuddy
```

### 📦 Install Dependencies

```powershell
npm install
```

### 🔑 Setup Environment Variables

Create a `.env.local` file in your project root:

```
NEXT_PUBLIC_VAPI_WEB_TOKEN=
NEXT_PUBLIC_VAPI_WORKFLOW_ID=
GOOGLE_GENERATIVE_AI_API_KEY=
NEXT_PUBLIC_BASE_URL=
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
FIREBASE_PROJECT_ID=
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY=
```

➡️ Replace placeholders with your actual Firebase + Vapi credentials.

### ▶️ Run Dev Server

```powershell
npm run dev
```

Now open [http://localhost:3000](http://localhost:3000) to see MockBuddy in action 🎉

---

⚡ Done! You’re all set with MockBuddy, your AI-powered interview practice partner.
