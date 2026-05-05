import React from 'react';
import styles from './CTA.module.css';

export default function CTA({ onUploadClick }) {
  return (
    <section className={styles.cta}>
      <div className={`container`}>
        <div className={`glass-panel ${styles.box}`}>
          <h2>Ready to get noticed?</h2>
          <p>Join thousands of professionals who have already upgraded their careers.</p>
          <button className="button-primary" onClick={onUploadClick}>
            Enhance Your Resume Now
          </button>
        </div>
      </div>
    </section>
  );
}
