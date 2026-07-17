// app/maintenance-login/page.tsx
"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function MaintenanceLogin() {
  const [pass, setPass] = useState("");
  const [error, setError] = useState(false);
  const router = useRouter();

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(false);
    
    const res = await fetch('/api/maintenance-verify', {
      method: 'POST',
      body: JSON.stringify({ pass }),
    });

    if (res.ok) {
      router.push('/');
      router.refresh(); // Curățăm cache-ul ca middleware-ul să vadă noul cookie live
    } else {
      setError(true);
    }
  };

  return (
    <div style={{ 
      background: "#111315", 
      minHeight: "100vh", 
      display: "flex", 
      alignItems: "center", 
      justifyContent: "center", 
      fontFamily: "monospace",
      color: "#e5e7eb"
    }}>
      <form onSubmit={handleVerify} style={{ display: "flex", flexDirection: "column", gap: "1rem", textAlign: "center", maxWidth: "320px", width: "100%", padding: "2rem" }}>
        <p style={{ color: "#f97316", fontSize: "1.5rem", margin: 0, fontWeight: "bold" }}>
          // system locked.
        </p>
        <p style={{ color: "#6b7280", fontSize: "0.9rem", margin: 0, textTransform: "lowercase" }}>
          site-ul reznex se afla sub mentenanta. introdu cheia de bypass pentru acces.
        </p>
        <input 
          type="password" 
          value={pass} 
          onChange={e => setPass(e.target.value)} 
          placeholder="enter bypass key..."
          style={{ 
            background: "#16181c", 
            border: error ? "1px solid #ef4444" : "1px solid #374151", 
            padding: "0.75rem", 
            color: "#e5e7eb", 
            textAlign: "center",
            fontSize: "1.1rem",
            outline: "none"
          }}
        />
        {error && <p style={{ color: "#ef4444", margin: 0, fontSize: "0.85rem" }}>// acces respins. cheie incorecta.</p>}
        <button type="submit" style={{ 
          background: "#f97316", 
          color: "#111315", 
          border: "none", 
          padding: "0.75rem", 
          cursor: "pointer",
          fontWeight: "bold",
          fontSize: "1rem"
        }}>
          → initiate bypass
        </button>
      </form>
    </div>
  );
}