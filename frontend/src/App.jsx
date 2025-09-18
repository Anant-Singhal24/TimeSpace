import { useState } from "react";
import CodeEditor from "./components/CodeEditor";
import ResultCard from "./components/ResultCard";
import Header from "./components/Header";
import Footer from "./components/Footer";
import LoadingSpinner from "./components/LoadingSpinner";
import { analyzeCode } from "./services/api";
import { useTheme } from "./contexts/ThemeContext";

function App() {
  const { isDarkMode } = useTheme();
  const [code, setCode] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleAnalyze = async () => {
    if (!code.trim()) {
      setError("Please enter some code to analyze");
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const analysisResult = await analyzeCode(code);
      setResult(analysisResult);
    } catch (err) {
      setError(
        err.message || "Failed to analyze code. Please try again later."
      );
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  const handleRetry = () => {
    handleAnalyze();
  };

  return (
    <div
      className={`min-h-screen flex flex-col transition-colors duration-300 ${
        isDarkMode ? "dark" : ""
      }`}
    >
      <Header />

      <main className="container-custom flex-grow py-8">
        <div className="max-w-5xl mx-auto">
          <CodeEditor code={code} setCode={setCode} />

          {error && (
            <div className="bg-red-50 dark:bg-red-900/30 border-l-4 border-red-500 p-4 my-4">
              <div className="flex flex-col">
                <p className="text-red-700 dark:text-red-400 mb-2">{error}</p>
                <button
                  onClick={handleRetry}
                  className="self-start text-sm bg-red-100 dark:bg-red-800 text-red-800 dark:text-red-200 px-3 py-1 rounded-md hover:bg-red-200 dark:hover:bg-red-700 transition-colors"
                >
                  Retry
                </button>
              </div>
            </div>
          )}

          <div className="mt-6 flex justify-center">
            <button
              className="btn btn-primary flex items-center justify-center"
              onClick={handleAnalyze}
              disabled={loading || !code.trim()}
            >
              {loading ? (
                <>
                  <LoadingSpinner size="small" />
                  <span className="ml-2">Analyzing...</span>
                </>
              ) : (
                "Analyze Complexity"
              )}
            </button>
          </div>

          {loading && (
            <div className="mt-12 flex flex-col items-center">
              <LoadingSpinner />
              <p className="mt-4 text-gray-600 dark:text-gray-300">
                Analyzing your code...
              </p>
            </div>
          )}

          {result && !loading && (
            <div className="mt-12">
              <ResultCard result={result} />
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
