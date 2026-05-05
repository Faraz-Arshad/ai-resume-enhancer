import React from 'react';
import styles from './Features.module.css';

const featuresList = [
  {
    title: 'High Precision Extraction',
    description: 'We accurately pull out the core data from your PDF, DOCX, or TXT file using advanced parsers.',
    icon: '🎯'
  },
  {
    title: 'Gemini AI Optimization',
    description: 'Powered by the latest Gemini models to restructure, rephrase, and enhance your bullet points for maximum impact.',
    icon: '✨'
  },
  {
    title: 'ATS Friendly',
    description: 'Ensures your resume uses the right keywords and formatting to pass through automated screening systems.',
    icon: '🤖'
  }
];

export default function Features() {
  return (
    <section id="features" className={styles.features}>
      <div className={`container`}>
        <div className={styles.header}>
          <h2>Why Choose Our AI?</h2>
          <p>Get an unfair advantage in the job market with our cutting-edge enhancement engine.</p>
        </div>
        
        <div className={styles.grid}>
          {featuresList.map((feature, index) => (
            <div key={index} className={`glass-panel ${styles.card}`}>
              <div className={styles.icon}>{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
