// app/admin/broadcast/page.tsx
"use client";

import { useState } from "react";

export default function AdminBroadcastPage() {
  const [adminKey, setAdminKey] = useState("");
  const [subject, setSubject] = useState("");
  const [content, setContent] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [responseMsg, setResponseMsg] = useState("");

  const handleBroadcast = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Safety check to prevent accidental blank broadcasts
    if (!confirm("WARNING: This will email ALL registered users. Proceed?")) return;
    
    setStatus("sending");
    setResponseMsg("");

    try {
      const res = await fetch("/api/admin/broadcast", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          adminKey,
          subject,
          htmlMessage: content,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus("success");
        setResponseMsg(data.message || "Broadcast sent successfully.");
        setSubject("");
        setContent("");
      } else {
        setStatus("error");
        setResponseMsg(data.error || "Failed to send broadcast.");
      }
    } catch (err) {
      setStatus("error");
      setResponseMsg("Network error. Could not reach the broadcast server.");
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-300 p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex items-center gap-4 border-b border-neutral-800 pb-6">
          <div className="h-3 w-3 rounded-full bg-red-500 animate-pulse shadow-[0_0_15px_rgba(239,68,68,0.5)]"></div>
          <div>
            <h1 className="text-2xl font-bold text-white tracking-widest uppercase">
              SHV Command Center
            </h1>
            <p className="text-xs text-neutral-500 uppercase tracking-widest mt-1">
              Global Broadcast System • Authorized Personnel Only
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          
          {/* LEFT COLUMN: The Form */}
          <div className="bg-neutral-900 border border-neutral-800 p-6 md:p-8 rounded-2xl shadow-2xl space-y-6">
            <form onSubmit={handleBroadcast} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-widest text-neutral-500">Authorization Key</label>
                <input
                  type="password"
                  required
                  value={adminKey}
                  onChange={(e) => setAdminKey(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neutral-500 transition-colors"
                  placeholder="Enter your admin secret key..."
                  disabled={status === "sending"}
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-widest text-neutral-500">Email Subject</label>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neutral-500 transition-colors"
                  placeholder="e.g., Utopian Space Cohort 1 is Live"
                  disabled={status === "sending"}
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-end">
                  <label className="text-xs font-semibold uppercase tracking-widest text-neutral-500">Message Content (HTML Supported)</label>
                  <span className="text-[10px] text-neutral-600 uppercase">Tip: Use &lt;img src=&quot;...&quot;&gt; for images</span>
                </div>
                <textarea
                  required
                  rows={12}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neutral-500 transition-colors font-mono text-sm"
                  placeholder="<p>Write your update here...</p><br/><img src='https://your-image-link.com/img.jpg' style='width: 100%; border-radius: 8px;' />"
                  disabled={status === "sending"}
                />
              </div>

              {/* Status Messages */}
              {status === "success" && (
                <div className="p-4 bg-green-950/30 border border-green-900 text-green-400 rounded-lg text-sm font-medium">
                  {responseMsg}
                </div>
              )}
              {status === "error" && (
                <div className="p-4 bg-red-950/30 border border-red-900 text-red-400 rounded-lg text-sm font-medium">
                  {responseMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full bg-white text-neutral-950 font-bold uppercase tracking-widest py-4 rounded-lg hover:bg-neutral-200 transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {status === "sending" ? "Transmitting to Network..." : "Broadcast to All Users"}
              </button>
            </form>
          </div>

          {/* RIGHT COLUMN: Live Email Preview */}
          <div className="bg-white rounded-2xl border border-neutral-200 shadow-2xl overflow-hidden sticky top-8">
            <div className="bg-neutral-100 border-b border-neutral-200 px-4 py-3 flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                <div className="w-3 h-3 rounded-full bg-green-400"></div>
              </div>
              <span className="text-xs font-semibold uppercase tracking-widest text-neutral-400 ml-4">Inbox Preview</span>
            </div>
            
            {/* The exact shell the backend will use to wrap the email */}
            <div className="p-8 max-h-[600px] overflow-y-auto">
              <div style={{ fontFamily: "sans-serif", maxWidth: "600px", margin: "0 auto", color: "#171717" }}>
                {/* Email Header */}
                <div style={{ borderBottom: "1px solid #eaeaea", paddingBottom: "20px", marginBottom: "30px" }}>
                  <h2 style={{ fontSize: "14px", fontWeight: 600, letterSpacing: "0.2em", textTransform: "uppercase", color: "#000", margin: 0 }}>
                    SHV GROUPS
                  </h2>
                </div>
                
                {/* Email Subject Preview */}
                <h1 style={{ fontSize: "24px", fontWeight: 600, marginBottom: "20px", letterSpacing: "-0.02em" }}>
                  {subject || "Your Subject Line Here"}
                </h1>

                {/* Live Content Injection */}
                <div 
                  style={{ fontSize: "16px", lineHeight: "1.6", color: "#404040" }}
                  dangerouslySetInnerHTML={{ __html: content || "<p style='color: #a3a3a3;'>Start typing HTML to see your stylized email preview...</p>" }}
                />

                {/* Email Footer */}
                <div style={{ marginTop: "50px", paddingTop: "20px", borderTop: "1px solid #eaeaea", fontSize: "12px", color: "#888" }}>
                  SHV Groups Pvt Ltd.<br/>
                  You are receiving this transmission because you hold an active clearance tier in the SHV Network.
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}