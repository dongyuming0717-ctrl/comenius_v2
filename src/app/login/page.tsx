"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { GraduationCap, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") || "/portfolio";
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [school, setSchool] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const grantAccess = (type: "preview" | "granted") => {
    const userId = "user_" + Math.random().toString(36).slice(2, 10);
    document.cookie = `demo_access=${type}; path=/; max-age=${type === "preview" ? 3600 : 86400}; SameSite=Lax`;
    document.cookie = `demo_user=${userId}; path=/; max-age=${type === "preview" ? 3600 : 86400}; SameSite=Lax`;
    router.push(redirect);
  };

  const handleDemoRequest = (e: React.FormEvent) => {
    e.preventDefault();
    // For MVP: store request in localStorage, grant immediate preview
    const requests = JSON.parse(localStorage.getItem("demo_requests") || "[]");
    requests.push({ name, email, school, date: new Date().toISOString() });
    localStorage.setItem("demo_requests", JSON.stringify(requests));
    setSubmitted(true);
    grantAccess("granted");
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[#F4F3F3]">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2.5 text-gray-900 no-underline">
            <GraduationCap className="h-8 w-8 text-[#BD4843]" />
            <span className="text-xl font-semibold tracking-tight">Comenius</span>
          </Link>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl border border-[#e5e7eb] p-8">
          {!submitted ? (
            <>
              <div className="text-center mb-6">
                <h1 className="text-xl font-bold text-zinc-900 mb-1" style={{ fontFamily: "'Wix Madefor Display', sans-serif" }}>
                  Request Demo Access
                </h1>
                <p className="text-sm text-zinc-400">
                  一生一册 is available by invitation. Fill out the form below to get access, or try a quick preview.
                </p>
              </div>

              <form onSubmit={handleDemoRequest} className="space-y-4">
                <div>
                  <label className="text-[12px] font-medium text-zinc-700">Your Name</label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Zhang Laoshi"
                    className="w-full h-10 rounded-lg border border-zinc-200 px-3 text-[13px] mt-1 focus:outline-none focus:ring-2 focus:ring-[#BD4843]/20 focus:border-[#BD4843]"
                  />
                </div>
                <div>
                  <label className="text-[12px] font-medium text-zinc-700">Work Email</label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@school.edu"
                    className="w-full h-10 rounded-lg border border-zinc-200 px-3 text-[13px] mt-1 focus:outline-none focus:ring-2 focus:ring-[#BD4843]/20 focus:border-[#BD4843]"
                  />
                </div>
                <div>
                  <label className="text-[12px] font-medium text-zinc-700">School / Organization</label>
                  <input
                    type="text"
                    value={school}
                    onChange={(e) => setSchool(e.target.value)}
                    placeholder="e.g. Shanghai International School"
                    className="w-full h-10 rounded-lg border border-zinc-200 px-3 text-[13px] mt-1 focus:outline-none focus:ring-2 focus:ring-[#BD4843]/20 focus:border-[#BD4843]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={!name || !email}
                  className="w-full h-11 bg-[#BD4843] text-white rounded-xl text-[13px] font-semibold hover:bg-[#A33D38] disabled:opacity-40 transition-colors flex items-center justify-center gap-2"
                >
                  Request Access <ArrowRight className="h-4 w-4" />
                </button>
              </form>

              <div className="relative my-5">
                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-zinc-200" /></div>
                <div className="relative flex justify-center"><span className="bg-white px-3 text-[11px] text-zinc-400">or</span></div>
              </div>

              <button
                onClick={() => grantAccess("preview")}
                className="w-full h-11 border-2 border-zinc-200 rounded-xl text-[13px] font-medium text-zinc-600 hover:border-[#BD4843] hover:text-[#BD4843] transition-colors flex items-center justify-center gap-2"
              >
                <Sparkles className="h-4 w-4" /> Quick Preview (1 hour)
              </button>

              <p className="text-[11px] text-zinc-300 text-center mt-4">
                Preview mode gives you limited access to explore the platform.
              </p>
            </>
          ) : (
            <div className="text-center py-6">
              <CheckCircle2 className="h-12 w-12 text-green-500 mx-auto mb-3" />
              <h1 className="text-xl font-bold text-zinc-900 mb-2">Access Granted</h1>
              <p className="text-sm text-zinc-400 mb-1">Thank you, {name}!</p>
              <p className="text-[12px] text-zinc-400">Redirecting to your dashboard...</p>
            </div>
          )}
        </div>

        <p className="text-center text-[11px] text-zinc-300 mt-6">
          Already have access? <Link href="/login" className="text-[#BD4843] hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
