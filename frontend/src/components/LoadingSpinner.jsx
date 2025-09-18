import React from "react";
import { useTheme } from "../contexts/ThemeContext";

const LoadingSpinner = ({ size = "regular" }) => {
  const { isDarkMode } = useTheme();
  const sizeClass = size === "small" ? "w-4 h-4" : "w-10 h-10";
  const colorClass = isDarkMode
    ? "border-gray-700 border-t-primary-500"
    : "border-gray-200 border-t-primary-600";

  return (
    <div
      className={`animate-spin rounded-full border-4 ${colorClass} ${sizeClass}`}
    ></div>
  );
};

export default LoadingSpinner;
