import React from 'react';
import styles from './Testimonials.module.css';

const testimonials = [
  {
    quote: "The Gemini AI optimization completely transformed my resume. I started getting interviews within a week!",
    author: "Sarah J.",
    role: "Software Engineer"
  },
  {
    quote: "I didn't realize how poorly my old resume was formatted for ATS until I used this tool. Highly recommended.",
    author: "Michael T.",
    role: "Product Manager"
  },
  {
    quote: "The PDF extraction is flawless, and the suggested enhancements made my experience sound much more impactful.",
    author: "Elena R.",
    role: "Marketing Director"
  }
];

export default function Testimonials() {
  return (
    <section className={styles.testimonials}>
      <div className={`container`}>
        <div className={styles.header}>
          <h2>Success Stories</h2>
          <p>See what others are saying about our AI Resume Enhancer.</p>
        </div>
        
        <div className={styles.grid}>
          {testimonials.map((t, idx) => (
            <div key={idx} className={`glass-panel ${styles.card}`}>
              <div className={styles.quoteMark}>"</div>
              <p className={styles.quote}>{t.quote}</p>
              <div className={styles.authorInfo}>
                <div className={styles.avatar}>{t.author.charAt(0)}</div>
                <div>
                  <h4>{t.author}</h4>
                  <span>{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
