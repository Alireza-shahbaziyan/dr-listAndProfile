import { useCallback } from "react";

export const useTruncateText = (text, maxLength) => {
  return useCallback(() => {
    if (!text) return ""; // Handles null/undefined/empty string
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength) + '...';
  }, [text, maxLength]);
};
