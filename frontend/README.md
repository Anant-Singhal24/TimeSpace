# TimeSpace Frontend

This is the frontend application for the TimeSpace code complexity analyzer.

## Setup

1. Install dependencies:

```
npm install
```

2. Create a `.env` file in this directory with the following content:

```
VITE_API_URL=http://localhost:5000
```

## Running the Application

Development mode:

```
npm run dev
```

Build for production:

```
npm run build
```

Preview production build:

```
npm run preview
```

## Features

- Modern user interface built with React and Tailwind CSS
- Code editor for entering or pasting code
- Real-time complexity analysis via the backend API
- Responsive design for all device sizes
- Loading animation during API calls

## Deployment

To deploy to Netlify:

1. Build the project: `npm run build`
2. Set environment variables in Netlify:
   - VITE_API_URL=[your backend URL]
3. Deploy the `dist` folder to Netlify
