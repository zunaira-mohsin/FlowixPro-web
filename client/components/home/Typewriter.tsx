import { useState, useEffect } from "react";
import styles from "./Typewriter.module.css";

interface TypewriterProps {
  words: string[];
  typingSpeed?: number; // ms per character
  deletingSpeed?: number; // ms per character
  pauseTime?: number; // ms between words
  className?: string;
}

export function Typewriter({
  words,
  typingSpeed = 100,
  deletingSpeed = 50,
  pauseTime = 1500,
  className = "",
}: TypewriterProps) {
  const [displayed, setDisplayed] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [typing, setTyping] = useState(true);

  // Determine longest word length for stable width
  const maxWordLength = Math.max(...words.map((w) => w.length));

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    const currentWord = words[wordIndex];
    if (typing) {
      if (displayed.length < currentWord.length) {
        timeout = setTimeout(() => {
          setDisplayed(currentWord.slice(0, displayed.length + 1));
        }, typingSpeed);
      } else {
        timeout = setTimeout(() => setTyping(false), pauseTime);
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => {
          setDisplayed(currentWord.slice(0, displayed.length - 1));
        }, deletingSpeed);
      } else {
        setWordIndex((wordIndex + 1) % words.length);
        setTyping(true);
      }
    }
    return () => clearTimeout(timeout);
  }, [displayed, typing, wordIndex, words, typingSpeed, deletingSpeed, pauseTime]);

    return (
      <span
        className={`${styles.typewriterContainer} ${className}`}
        style={{ minWidth: `${maxWordLength + 1}ch`, minHeight: '1em', lineHeight: '1', whiteSpace: 'nowrap' }}
      >
        <span className={styles.typewriterText}>{displayed}</span>
        <span className={styles.typewriterCursor} aria-hidden="true"></span>
      </span>
    );
}
/* Typewriter cursor styling */
