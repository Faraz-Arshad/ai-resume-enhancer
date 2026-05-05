import Head from "next/head";
import { useState, useRef } from "react";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";

export default function Home() {
  const fileInputRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    setError(null);
    setResult(null);

    const formData = new FormData();
    formData.append("resume", file);

    try {
      const res = await fetch("/api/enhance", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to enhance resume");
      }

      setResult(data.enhancedContent);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Head>
        <title>AI Resume Enhancer | Land Your Dream Job</title>
        <meta name="description" content="AI-powered resume optimization tool using Gemini." />
      </Head>
      <main>
        <input 
          type="file" 
          ref={fileInputRef} 
          style={{ display: 'none' }} 
          accept=".txt,.pdf,.docx" 
          onChange={handleFileChange}
        />
        
        <Hero onUploadClick={handleUploadClick} />
        
        {/* Results Section */}
        {(loading || result || error) && (
          <section id="results" className="container" style={{ padding: '50px 20px', textAlign: 'center', scrollMarginTop: '100px' }}>
            <h2 style={{ marginBottom: '20px', fontSize: '2.5rem' }}>Your Enhancement Results</h2>
            {loading && <div style={{ fontSize: '1.25rem', color: '#d1a3ff', margin: '40px 0', fontWeight: 'bold' }} className="animate-fade-in">🧠 Analyzing and optimizing your resume... Please wait.</div>}
            {error && <div style={{ color: '#ff6b6b', background: 'rgba(255, 0, 0, 0.1)', padding: '20px', borderRadius: '12px', border: '1px solid rgba(255,0,0,0.3)', margin: '20px 0' }}>Error: {error}</div>}
            {result && (
              <div className="glass-panel animate-fade-in" style={{ textAlign: 'left', padding: '40px', whiteSpace: 'pre-wrap', maxHeight: '600px', overflowY: 'auto', fontSize: '1.1rem', lineHeight: '1.6' }}>
                {result}
              </div>
            )}
          </section>
        )}

        <Features />
        <Testimonials />
        <Pricing />
        <CTA onUploadClick={handleUploadClick} />
      </main>
    </>
  );
}
