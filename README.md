# TimeSpace Complexity Analyzer

A full-stack web application that analyzes time and space complexity of code snippets using Google Gemini AI.

## Project Structure

- `/frontend`: Vite + React frontend with Tailwind CSS
- `/backend`: Node.js + Express backend with Google Gemini API integration

## Features

- Paste or write code in the editor with syntax highlighting
- Get AI-powered comprehensive code analysis:
  - Time complexity (Big O notation) with detailed explanation
  - Space complexity analysis
  - Code quality assessment with score and strengths/weaknesses
  - Optimization suggestions
  - Performance factors identification
- Responsive design for all devices
- Modern, clean UI with dark mode support
- Multiple programming language support
- Copy functionality for sharing analysis results

## Setup Instructions

### Frontend Setup

1. Navigate to the frontend directory: `cd frontend`
2. Install dependencies: `npm install`
3. Create a `.env` file with: `VITE_API_URL=http://localhost:5000`
4. Start development server: `npm run dev`

### Backend Setup

1. Navigate to the backend directory: `cd backend`
2. Install dependencies: `npm install`
3. Create a `.env` file with your Google Gemini API key: `GOOGLE_API_KEY=your_api_key_here`
4. Start the server: `npm start`

## Deployment

### Frontend Deployment (Render)

1. Build your frontend: `npm run build`
2. Set the `dist` folder to Render
3. Add environment variables in Render dashboard

### Backend Deployment (Render)

1. Create a new Web Service on Render
2. Connect to your GitHub repository
3. Set the build command: `npm install`
4. Set the start command: `npm run dev`
5. Add environment variables in the Render dashboard

## Technologies Used

- **Frontend**: React, Vite, Tailwind CSS, React Syntax Highlighter
- **Backend**: Node.js, Express
- **AI Integration**: Google Gemini AI API (gemini-2.0-flash model)
- **DevOps**: Environment variables for secure API key management
