import axios from "axios";

// Get the API URL from environment variables with a fallback
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

// Create a custom axios instance with some defaults
const apiClient = axios.create({
  baseURL: API_URL,
  timeout: 30000, // 30 seconds timeout
  headers: {
    "Content-Type": "application/json",
  },
});
export const analyzeCode = async (code) => {
  try {
    const response = await apiClient.post("/api/analyze", { code });
    return response.data;
  } catch (error) {
    throw new Error("Failed to send request. Please try again later.");
  }
};

// export const analyzeCode = async (code) => {
//   try {
//     const response = await apiClient.post("/api/analyze", { code });
//     return response.data;
//   } catch (error) {
//     // Detailed error handling
//     if (error.code === "ECONNABORTED") {
//       throw new Error(
//         "Request timed out. The server might be busy. Please try again."
//       );
//     } else if (error.code === "ERR_NETWORK") {
//       throw new Error(
//         "Network error. Please check your internet connection and ensure the backend server is running."
//       );
//     } else if (error.response) {
//       // The request was made and the server responded with a status code
//       // that falls out of the range of 2xx
//       const statusCode = error.response.status;
//       const message = error.response.data?.error || "Server error";

//       if (statusCode === 429) {
//         throw new Error(
//           "Too many requests. Please wait a moment and try again."
//         );
//       } else if (statusCode >= 500) {
//         throw new Error(`Server error (${statusCode}): ${message}`);
//       } else {
//         throw new Error(message);
//       }
//     } else if (error.request) {
//       // The request was made but no response was received
//       throw new Error(
//         "No response from server. Please check your connection and ensure the backend server is running."
//       );
//     } else {
//       // Something happened in setting up the request
//       throw new Error("Failed to send request. Please try again later.");
//     }
//   }
// };
