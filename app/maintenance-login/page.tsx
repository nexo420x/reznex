// app/maintenance-login/page.tsx
"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function MaintenanceLogin() {
  const [pass, setPass] = useState("");
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pass || loading) return;
    
    setError(false);
    setLoading(true);
    
    try {
      const res = await fetch('/api/maintenance-verify', {
        method: 'POST',
        body: JSON.stringify({ pass }),
      });

      if (res.ok) {
        router.push('/');
        router.refresh();
      } else {
        setError(true);
      }
    } catch (err) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      background: "#090a0f", 
      minHeight: "100vh", 
      display: "flex", 
      alignItems: "center", 
      justifyContent: "center", 
      fontFamily: "Inter, system-ui, -apple-system, sans-serif",
      color: "#f3f4f6",
      padding: "1.5rem",
      position: "relative",
      overflow: "hidden"
    }}>
  
<div style={{
  pointerEvents: "none",
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "500px",
  height: "500px",
  background: "radial-gradient(circle, rgba(99,102,241,0.08) 0%, rgba(0,0,0,0) 70%)",
  zIndex: 1
}} />

      <form 
        onSubmit={handleVerify} 
        style={{ 
          display: "flex", 
          flexDirection: "column", 
          gap: "1.25rem", 
          textAlign: "center", 
          maxWidth: "400px", 
          width: "100%", 
          padding: "2.5rem 2rem",
          background: "rgba(17, 19, 24, 0.7)",
          backdropFilter: "blur(16px)",
          borderRadius: "24px",
          border: "1px solid rgba(255, 255, 255, 0.06)",
          boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)",
          zIndex: 2
        }}
      >
        {/* Branding mini */}
        <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", marginBottom: "0.5rem" }}>
          <h1 style={{ 
            fontSize: "1.25rem", 
            fontWeight: 700, 
            letterSpacing: "-0.02em", 
            margin: 0,
            background: "linear-gradient(to right, #ffffff, #9ca3af)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent"
          }}>
            Reznex
          </h1>
          <p style={{ color: "#9ca3af", fontSize: "0.875rem", margin: 0, lineHeight: "1.5" }}>
            Platforma se află într-o scurtă sesiune de actualizare. Introdu parola daca ai rol de administrator.
          </p>
        </div>

        {/* Input securizat */}
        <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem", textAlign: "left" }}>
          <input 
            type="password" 
            value={pass} 
            onChange={e => setPass(e.target.value)} 
            placeholder="Introduceți cheia de acces..."
            disabled={loading}
            style={{ 
              background: "rgba(255, 255, 255, 0.03)", 
              border: error ? "1px solid rgba(239, 68, 68, 0.4)" : "1px solid rgba(255, 255, 255, 0.08)", 
              borderRadius: "12px",
              padding: "0.875rem 1rem", 
              color: "#ffffff", 
              fontSize: "0.95rem",
              outline: "none",
              transition: "all 0.2s ease",
              boxShadow: "inset 0 2px 4px rgba(0,0,0,0.2)"
            }}
            onFocus={(e) => {
              if(!error) e.target.style.border = "1px solid rgba(99, 102, 241, 0.5)";
            }}
            onBlur={(e) => {
              if(!error) e.target.style.border = "1px solid rgba(255, 255, 255, 0.08)";
            }}
          />
          {error && (
            <p style={{ color: "#f87171", margin: "0.25rem 0 0 0", fontSize: "0.8rem", fontWeight: 500 }}>
              Cheia de acces introdusă este incorectă.
            </p>
          )}
        </div>

        {/* Buton Premium */}
        <button 
          type="submit" 
          disabled={loading || !pass}
          style={{ 
            background: loading ? "#374151" : "#ffffff", 
            color: "#090a0f", 
            border: "none", 
            borderRadius: "12px",
            padding: "0.875rem", 
            cursor: pass && !loading ? "pointer" : "not-allowed",
            fontWeight: 600,
            fontSize: "0.925rem",
            transition: "all 0.2s ease",
            opacity: pass && !loading ? 1 : 0.6,
            boxShadow: "0 4px 12px rgba(255, 255, 255, 0.1)"
          }}
        >
          {loading ? "Se verifică..." : "Deblochează platforma"}
        </button>
      </form>
    </div>
  );
}