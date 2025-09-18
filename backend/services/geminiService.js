const { GoogleGenerativeAI } = require("@google/generative-ai");
const dotenv = require("dotenv");
// Load environment variables
dotenv.config();

// Initialize the Google Generative AI with the API key
const API_KEY = process.env.GOOGLE_API_KEY;
const genAI = new GoogleGenerativeAI(API_KEY);

// Get the model
const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

const analyzeCodeComplexity = async (code) => {
  try {
    const prompt = `Analyze the following code and provide a detailed complexity analysis including:

1. Time Complexity
   - Big O notation
   - Detailed explanation of time complexity including why this complexity applies
   - Analysis of different operations and their impact on overall time complexity
   - Best, average, and worst-case scenarios if applicable

2. Space Complexity
   - Big O notation for space usage
   - Detailed explanation of memory usage
   - Analysis of different variables, data structures and their impact on space complexity
   - Auxiliary space vs. input space considerations

3. Code Quality Assessment
   - Score on a scale of 1-10
   - Assessment of code readability, maintainability, and efficiency
   - Strengths and weaknesses in implementation

4. Potential Optimizations
   - Specific suggestions to improve efficiency
   - Alternative algorithms or data structures if applicable
   - Code refactoring recommendations

5. Key Performance Factors
   - Identification of bottlenecks
   - Operations that dominate the runtime
   - Edge cases that affect performance

Here's the code to analyze:

${code}

Please provide the analysis in a structured JSON format with these exact keys:
{
  "timeComplexity": "Big O notation (e.g., O(n²))",
  "timeComplexityDetail": "Detailed explanation of the time complexity",
  "timeComplexityAnalysis": "Analysis of different operations and their impact",
  "spaceComplexity": "Big O notation (e.g., O(n))",
  "spaceComplexityDetail": "Detailed explanation of the space complexity",
  "spaceComplexityAnalysis": "Analysis of different variables and data structures",
  "codeQuality": {
    "score": number (1-10),
    "assessment": "Overall assessment of code quality",
    "strengths": ["Strength 1", "Strength 2", ...],
    "weaknesses": ["Weakness 1", "Weakness 2", ...]
  },
  "optimizations": ["Specific optimization 1", "Specific optimization 2", ...],
  "performanceFactors": ["Factor 1", "Factor 2", ...]
}

Be comprehensive but concise in your analysis. Ensure all JSON fields are properly formatted.`;

    // Configure the generation
    const generationConfig = {
      temperature: 0.2,
      topK: 40,
      topP: 0.95,
      maxOutputTokens: 2048, // Increased token limit for more detailed analysis
    };

    // Call the Gemini API
    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig,
    });

    const response = result.response;

    // Get the text from the response
    const analysisText = response.text();

    try {
      // Find JSON in the response (in case the model wraps it with text)
      const jsonMatch = analysisText.match(/\{[\s\S]*\}/);
      const jsonString = jsonMatch ? jsonMatch[0] : analysisText;

      // Parse the response to ensure it's valid JSON
      const parsedAnalysis = JSON.parse(jsonString);
      return parsedAnalysis;
    } catch (parseError) {
      console.error("Failed to parse API response:", parseError);
      throw new Error("Invalid response format from Gemini API");
    }
  } catch (error) {
    console.error("Gemini API Error Details:", {
      message: error.message,
      name: error.name,
    });

    throw new Error(error.message || "Failed to analyze code");
  }
};

module.exports = {
  analyzeCodeComplexity,
  apiProvider: "Google Gemini",
};
