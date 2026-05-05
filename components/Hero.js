import React from 'react';
import styles from './Hero.module.css';

export default function Hero({ onUploadClick }) {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.heroContent}`}>
        <div className={styles.badge}>✨ Powered by Gemini AI</div>
        <h1 className={styles.title}>
          Elevate your career with an <br />
          <span className="text-gradient">AI-Optimized Resume</span>
        </h1>
        <p className={styles.subtitle}>
          Upload your resume in PDF, DOCX, or TXT. Our advanced AI will analyze, enhance, and tailor it to help you land your dream job with maximum precision.
        </p>
        <div className={styles.actions}>
          <button className="button-primary" onClick={onUploadClick}>
            Enhance My Resume Now
          </button>
          <a href="#features" className={styles.buttonSecondary}>
            See How It Works
          </a>
        </div>
      </div>
      
      <div className={styles.heroBackground}>
        <div className={styles.glow1}></div>
        <div className={styles.glow2}></div>
      </div>
    </section>
  );
}
