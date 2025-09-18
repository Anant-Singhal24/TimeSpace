import React, { useState } from "react";
import { useTheme } from "../contexts/ThemeContext";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import {
  vscDarkPlus,
  vs,
} from "react-syntax-highlighter/dist/esm/styles/prism";

// Helper function to convert markdown-style bold text to HTML
const formatText = (text) => {
  if (!text) return "";

  // Replace **text** with <strong>text</strong> for bold formatting
  const formattedText = text.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");

  return formattedText;
};

// Reusable copy button component
const CopyButton = ({ text, label = "Copy" }) => {
  const [copySuccess, setCopySuccess] = useState(false);

  const copyToClipboard = () => {
    // Remove HTML tags before copying
    const plainText = text.replace(/<[^>]*>/g, "");

    navigator.clipboard.writeText(plainText).then(
      () => {
        setCopySuccess(true);
        setTimeout(() => setCopySuccess(false), 2000);
      },
      (err) => {
        // Handle error silently
        setCopySuccess(false);
      }
    );
  };

  return (
    <button
      onClick={copyToClipboard}
      className={`text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 text-xs px-2 py-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors flex items-center ${
        copySuccess ? "text-green-500 dark:text-green-400" : ""
      }`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-3 w-3 mr-1"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        {copySuccess ? (
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 13l4 4L19 7"
          />
        ) : (
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2"
          />
        )}
      </svg>
      {copySuccess ? "Copied!" : label}
    </button>
  );
};

// Expandable section component for detailed information
const ExpandableSection = ({ title, content, isOpen = false }) => {
  const [expanded, setExpanded] = useState(isOpen);
  const { isDarkMode } = useTheme();

  const formattedContent = formatText(content);

  return (
    <div className="mt-2 border border-gray-200 dark:border-gray-700 rounded-md overflow-hidden">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex justify-between items-center p-3 text-left bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
      >
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
          {title}
        </span>
        <svg
          className={`w-4 h-4 transition-transform ${
            expanded ? "transform rotate-180" : ""
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>
      {expanded && (
        <div className="p-3 bg-white dark:bg-gray-900">
          <p
            className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-line"
            dangerouslySetInnerHTML={{ __html: formattedContent }}
          ></p>
        </div>
      )}
    </div>
  );
};

const ResultCard = ({ result }) => {
  const { isDarkMode } = useTheme();

  if (!result) return null;

  // Helper function to concatenate detailed analysis text
  const getComplexityDetails = (notation, detail, analysis) => {
    let text = notation || "";
    if (detail) text += "\n\n" + detail;
    if (analysis) text += "\n\n" + analysis;
    return text;
  };

  return (
    <div className="card border border-gray-200 dark:border-dark-100">
      <h2 className="text-xl font-bold mb-6 text-gray-800 dark:text-white flex items-center">
        <svg
          className="w-5 h-5 mr-2 text-primary-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
          />
        </svg>
        Analysis Results
      </h2>

      <div className="space-y-6">
        {/* Time Complexity Section */}
        <div className="bg-gray-50 dark:bg-dark-100 p-4 rounded-md">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200">
              Time Complexity
            </h3>
            <CopyButton
              text={getComplexityDetails(
                result.timeComplexity,
                result.timeComplexityDetail,
                result.timeComplexityAnalysis
              )}
              label="Copy Details"
            />
          </div>
          <div className="flex items-center mb-4">
            <span
              className={`px-3 py-1 rounded-full text-sm font-medium ${getBadgeColor(
                result.timeComplexity
              )}`}
            >
              {result.timeComplexity}
            </span>
          </div>

          {result.timeComplexityDetail && (
            <ExpandableSection
              title="Detailed Explanation"
              content={result.timeComplexityDetail}
              isOpen={true}
            />
          )}

          {result.timeComplexityAnalysis && (
            <ExpandableSection
              title="Operation Analysis"
              content={result.timeComplexityAnalysis}
            />
          )}
        </div>

        {/* Space Complexity Section */}
        <div className="bg-gray-50 dark:bg-dark-100 p-4 rounded-md">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200">
              Space Complexity
            </h3>
            <CopyButton
              text={getComplexityDetails(
                result.spaceComplexity,
                result.spaceComplexityDetail,
                result.spaceComplexityAnalysis
              )}
              label="Copy Details"
            />
          </div>
          <div className="flex items-center mb-4">
            <span
              className={`px-3 py-1 rounded-full text-sm font-medium ${getBadgeColor(
                result.spaceComplexity
              )}`}
            >
              {result.spaceComplexity}
            </span>
          </div>

          {result.spaceComplexityDetail && (
            <ExpandableSection
              title="Detailed Explanation"
              content={result.spaceComplexityDetail}
              isOpen={true}
            />
          )}

          {result.spaceComplexityAnalysis && (
            <ExpandableSection
              title="Memory Usage Analysis"
              content={result.spaceComplexityAnalysis}
            />
          )}
        </div>

        {/* Code Quality Section */}
        {result.codeQuality && (
          <div className="mt-6">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200">
                Code Quality
              </h3>
              <CopyButton
                text={result.codeQuality.assessment}
                label="Copy Assessment"
              />
            </div>
            <div className="bg-gray-50 dark:bg-dark-100 p-4 rounded-md">
              <div className="flex items-center mb-3">
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                  <div
                    className="bg-blue-600 h-2.5 rounded-full"
                    style={{
                      width: `${(result.codeQuality.score / 10) * 100}%`,
                    }}
                  ></div>
                </div>
                <span className="ml-3 text-sm font-medium text-gray-700 dark:text-gray-300">
                  {result.codeQuality.score}/10
                </span>
              </div>
              <p
                className="text-gray-700 dark:text-gray-300 mb-4"
                dangerouslySetInnerHTML={{
                  __html: formatText(result.codeQuality.assessment),
                }}
              ></p>

              {/* Strengths and Weaknesses */}
              {result.codeQuality.strengths &&
                result.codeQuality.strengths.length > 0 && (
                  <div className="mt-3">
                    <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Strengths:
                    </h4>
                    <ul className="list-disc pl-5 space-y-1">
                      {result.codeQuality.strengths.map((strength, index) => (
                        <li
                          key={index}
                          className="text-sm text-gray-700 dark:text-gray-300"
                          dangerouslySetInnerHTML={{
                            __html: formatText(strength),
                          }}
                        ></li>
                      ))}
                    </ul>
                  </div>
                )}

              {result.codeQuality.weaknesses &&
                result.codeQuality.weaknesses.length > 0 && (
                  <div className="mt-3">
                    <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Areas for Improvement:
                    </h4>
                    <ul className="list-disc pl-5 space-y-1">
                      {result.codeQuality.weaknesses.map((weakness, index) => (
                        <li
                          key={index}
                          className="text-sm text-gray-700 dark:text-gray-300"
                          dangerouslySetInnerHTML={{
                            __html: formatText(weakness),
                          }}
                        ></li>
                      ))}
                    </ul>
                  </div>
                )}
            </div>
          </div>
        )}

        {/* Optimizations Section */}
        {result.optimizations && result.optimizations.length > 0 && (
          <div className="mt-6">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200">
                Suggested Optimizations
              </h3>
              <CopyButton
                text={result.optimizations.join("\n• ")}
                label="Copy All"
              />
            </div>
            <div className="bg-gray-50 dark:bg-dark-100 p-4 rounded-md">
              <ul className="list-disc pl-5 space-y-2">
                {result.optimizations.map((opt, index) => (
                  <li
                    key={index}
                    className="text-gray-700 dark:text-gray-300"
                    dangerouslySetInnerHTML={{ __html: formatText(opt) }}
                  ></li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Performance Factors Section */}
        {result.performanceFactors && result.performanceFactors.length > 0 && (
          <div className="mt-6">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200">
                Performance Factors
              </h3>
              <CopyButton
                text={result.performanceFactors.join("\n• ")}
                label="Copy All"
              />
            </div>
            <div className="bg-gray-50 dark:bg-dark-100 p-4 rounded-md">
              <ul className="list-disc pl-5 space-y-2">
                {result.performanceFactors.map((factor, index) => (
                  <li
                    key={index}
                    className="text-gray-700 dark:text-gray-300"
                    dangerouslySetInnerHTML={{ __html: formatText(factor) }}
                  ></li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Explanation Section (if available) */}
        {result.explanation && (
          <div className="mt-6">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200">
                Detailed Explanation
              </h3>
              <CopyButton text={result.explanation} label="Copy Explanation" />
            </div>
            <div className="bg-gray-50 dark:bg-dark-100 rounded-md overflow-hidden">
              <div className="overflow-auto max-h-[400px] custom-scrollbar">
                <SyntaxHighlighter
                  language="markdown"
                  style={isDarkMode ? vscDarkPlus : vs}
                  customStyle={{
                    margin: 0,
                    padding: "16px",
                    backgroundColor: isDarkMode ? "#1e293b" : "#f9fafb",
                    fontSize: "14px",
                    color: isDarkMode ? "#e2e8f0" : "#1e293b",
                  }}
                  wrapLongLines={true}
                  className="custom-scrollbar-thin"
                >
                  {result.explanation}
                </SyntaxHighlighter>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Function to determine badge color based on complexity
const getBadgeColor = (complexity) => {
  const complexityLower = complexity?.toLowerCase() || "";

  if (
    complexityLower.includes("o(1)") ||
    complexityLower.includes("constant")
  ) {
    return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300";
  } else if (
    complexityLower.includes("o(log") ||
    complexityLower.includes("logarithmic")
  ) {
    return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300";
  } else if (
    complexityLower.includes("o(n)") ||
    complexityLower.includes("linear")
  ) {
    return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300";
  } else if (
    complexityLower.includes("o(n log") ||
    complexityLower.includes("quasilinear")
  ) {
    return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300";
  } else if (
    complexityLower.includes("o(n²") ||
    complexityLower.includes("quadratic")
  ) {
    return "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300";
  } else if (
    complexityLower.includes("o(2^") ||
    complexityLower.includes("exponential")
  ) {
    return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300";
  } else if (
    complexityLower.includes("o(n!)") ||
    complexityLower.includes("factorial")
  ) {
    return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300";
  }

  return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300";
};

export default ResultCard;
