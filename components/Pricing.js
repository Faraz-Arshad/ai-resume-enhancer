import React from 'react';
import styles from './Pricing.module.css';

export default function Pricing() {
  return (
    <section id="pricing" className={styles.pricing}>
      <div className={`container`}>
        <div className={styles.header}>
          <h2>Simple, Transparent Pricing</h2>
          <p>Start for free and upgrade when you need more power.</p>
        </div>
        
        <div className={styles.grid}>
          <div className={`glass-panel ${styles.card}`}>
            <h3>Free</h3>
            <div className={styles.price}>$0<span>/mo</span></div>
            <ul className={styles.featuresList}>
              <li>✓ 1 Resume Enhancement</li>
              <li>✓ Basic AI Optimization</li>
              <li>✓ TXT Support</li>
              <li className={styles.disabled}>✕ PDF/DOCX Support</li>
            </ul>
            <button className={`button-primary ${styles.buttonOutline}`}>Get Started</button>
          </div>
          
          <div className={`glass-panel ${styles.card} ${styles.pro}`}>
            <div className={styles.badge}>Most Popular</div>
            <h3>Pro</h3>
            <div className={styles.price}>$9<span>/mo</span></div>
            <ul className={styles.featuresList}>
              <li>✓ Unlimited Enhancements</li>
              <li>✓ Advanced Gemini Models</li>
              <li>✓ PDF, DOCX, TXT Support</li>
              <li>✓ Keyword Matching</li>
            </ul>
            <button className="button-primary">Upgrade to Pro</button>
          </div>
        </div>
      </div>
    </section>
  );
}
