import React, { useState, useRef, useEffect } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import {
  vscDarkPlus,
  vs,
} from "react-syntax-highlighter/dist/esm/styles/prism";
import { useTheme } from "../contexts/ThemeContext";

const CodeEditor = ({ code, setCode }) => {
  const { isDarkMode } = useTheme();
  const [language, setLanguage] = useState("cpp");
  const [copySuccess, setCopySuccess] = useState(false);
  const textareaRef = useRef(null);
  const overlayRef = useRef(null);

  // Synchronize scrolling
  useEffect(() => {
    const textarea = textareaRef.current;
    const overlay = overlayRef.current;

    const handleScroll = () => {
      if (overlay && textarea) {
        overlay.scrollTop = textarea.scrollTop;
        overlay.scrollLeft = textarea.scrollLeft;
      }
    };

    if (textarea) {
      textarea.addEventListener("scroll", handleScroll);
      return () => textarea.removeEventListener("scroll", handleScroll);
    }
  }, []);

  const handleChange = (e) => {
    setCode(e.target.value);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(code).then(
      () => {
        setCopySuccess(true);
        setTimeout(() => setCopySuccess(false), 2000);
      },
      (err) => {
        // Error handling when clipboard copy fails
        setCopySuccess(false);
      }
    );
  };

  const languages = [
    { value: "cpp", label: "C++" },
    { value: "javascript", label: "JavaScript" },
    { value: "python", label: "Python" },
    { value: "java", label: "Java" },
    { value: "csharp", label: "C#" },
    { value: "go", label: "Go" },
    { value: "ruby", label: "Ruby" },
  ];

  return (
    <div className="card">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-2">
        <div className="flex items-center">
          <label className="text-gray-700 dark:text-gray-200 font-medium mr-3">
            Language:
          </label>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="bg-white dark:bg-dark-100 text-gray-800 dark:text-gray-200 border border-gray-300 dark:border-dark-100 rounded px-3 py-1 focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            {languages.map((lang) => (
              <option key={lang.value} value={lang.value}>
                {lang.label}
              </option>
            ))}
          </select>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={copyToClipboard}
            className={`text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 text-sm px-3 py-1 rounded-md hover:bg-gray-100 dark:hover:bg-dark-100 transition-colors flex items-center ${
              copySuccess ? "text-green-500 dark:text-green-400" : ""
            }`}
            disabled={!code}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 mr-1"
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
            {copySuccess ? "Copied!" : "Copy"}
          </button>
          <button
            onClick={() => setCode("")}
            className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 text-sm px-3 py-1 rounded-md hover:bg-gray-100 dark:hover:bg-dark-100 transition-colors"
            disabled={!code}
          >
            Clear
          </button>
        </div>
      </div>

      <div className="w-full h-[400px] border border-gray-300 dark:border-dark-100 rounded-md relative overflow-hidden">
        {/* Syntax highlighting overlay - No scrollbars */}
        <div
          ref={overlayRef}
          className="absolute inset-0 pointer-events-none no-scrollbar"
          style={{
            padding: "16px",
            backgroundColor: isDarkMode ? "#1e293b" : "#fafafa",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "relative",
              whiteSpace: "pre",
              width: "max-content",
              minWidth: "100%",
            }}
          >
            <SyntaxHighlighter
              language={language}
              style={isDarkMode ? vscDarkPlus : vs}
              customStyle={{
                margin: 0,
                padding: 0,
                background: "transparent",
                fontSize: "14px",
                lineHeight: "1.5",
                color: isDarkMode ? "#e2e8f0" : "#1e293b",
              }}
              wrapLines={false}
              wrapLongLines={false}
              preserveWhitespace={true}
            >
              {code || `// Paste or write your ${language} code here...`}
            </SyntaxHighlighter>
          </div>
        </div>

        {/* Editable textarea - Only scrollbars here */}
        <textarea
          ref={textareaRef}
          className="absolute inset-0 w-full h-full font-mono text-sm resize-none single-scrollbar bg-transparent text-transparent caret-gray-800 dark:caret-gray-200"
          value={code}
          onChange={handleChange}
          spellCheck="false"
          style={{
            padding: "16px",
            fontFamily:
              'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
            lineHeight: "1.5",
            caretColor: isDarkMode ? "white" : "black",
            whiteSpace: "pre",
            overflowWrap: "normal",
            tabSize: 2,
          }}
          placeholder=""
          wrap="off"
        ></textarea>
      </div>
    </div>
  );
};

export default CodeEditor;
