import { useState, useEffect } from "react";

export function useTypewriter(words: string[], delay: number = 2000) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer: number;
    const currentWord = words[currentWordIndex];

    if (isDeleting) {
      setCurrentText((prev) => currentWord.substring(0, prev.length - 1));
      if (currentText.length === 0) {
        setIsDeleting(false);
        setCurrentWordIndex((prev) => (prev + 1) % words.length);
      }
    } else {
      setCurrentText((prev) => currentWord.substring(0, prev.length + 1));
      if (currentText.length === currentWord.length) {
        timer = window.setTimeout(() => setIsDeleting(true), delay);
        return () => clearTimeout(timer);
      }
    }

    const typingSpeed = isDeleting ? 50 : 150;
    timer = window.setTimeout(() => {}, typingSpeed); // trigger re-render

    const timeout = setTimeout(() => {
      // dummy state update to trigger effect again
      setCurrentText((prev) => prev);
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, currentWordIndex, words, delay]);

  return currentText;
}
