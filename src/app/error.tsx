"use client";

import { useEffect } from "react";
import { RotateCcw } from "lucide-react";

import styles from "./error.module.css";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className={styles.page}>
      <section className={styles.panel}>
        <p>Madestays owner dashboard</p>
        <h1>We could not load your portfolio</h1>
        <span>The onboarding data may be temporarily unavailable. Please try again.</span>
        <button type="button" onClick={reset}>
          <RotateCcw size={17} aria-hidden="true" />
          Try again
        </button>
      </section>
    </main>
  );
}
