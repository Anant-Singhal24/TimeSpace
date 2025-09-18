# TimeSpace Backend

This is the backend service for the TimeSpace code complexity analyzer application using Google's Gemini API.

## Setup

1. Install dependencies:

```
npm install
```

2. The application will automatically create a `.env` file on first run, but you need to update it with your Google Gemini API key.

Edit the `.env` file and replace `YOUR_API_KEY` with your actual Google Gemini API key:

```
GOOGLE_API_KEY=your_google_gemini_api_key_here
PORT=5000
NODE_ENV=development
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5000
```

3. To get a Google Gemini API key:
   - Visit [Google AI Studio](https://aistudio.google.com/)
   - Go to API Keys and create a new key
   - Copy the API key and paste it into your `.env` file

## Running the Server

Development mode with auto-reload:

```
npm run dev
```

Production mode:

```
npm start
```

Test the Gemini API integration:

```
npm test
```

## API Endpoints

### GET /api

- Returns basic API status

### GET /api/health

- Returns health status of the API

### POST /api/analyze

- Analyzes code using Google's Gemini AI and returns complexity analysis
- Request body: `{ "code": "your code here" }`
- Response:

```json
{
  "timeComplexity": "O(n²)",
  "spaceComplexity": "O(1)",
  "codeQuality": {
    "score": 7,
    "assessment": "The code is well structured..."
  },
  "optimizations": ["..."],
  "performanceFactors": ["..."]
}
```
