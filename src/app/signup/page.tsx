"use client";

import Link from "next/link";
import { useState } from "react";

export default function SignupPage() {
  const [role, setRole] = useState("STUDENT");

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[#F4F3F3]">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2.5 text-gray-900 no-underline">
            <div className="w-10 h-10 bg-[#BD4843] rounded-xl flex items-center justify-center">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                <path d="M6 12v5c0 1.1 2.7 2 6 2s6-.9 6-2v-5" />
              </svg>
            </div>
            <span className="text-xl font-semibold tracking-tight">Comenius</span>
          </Link>
        </div>

        <div className="bg-white rounded-2xl border border-[#e5e7eb] p-8">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Wix Madefor Display', sans-serif", letterSpacing: "-0.02em" }}>
              Create your account
            </h1>
            <p className="text-sm text-[#909898] mt-2">Start your journey with Comenius</p>
          </div>

          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-1.5">
              <label htmlFor="name" className="text-[13px] font-medium text-gray-700">Full Name</label>
              <input id="name" placeholder="Your name"
                className="w-full px-3.5 py-2.5 bg-[#F4F3F3] border border-[#e5e7eb] rounded-xl text-sm text-gray-900 placeholder:text-[#909898] focus:outline-none focus:ring-2 focus:ring-[#BD4843]/20 focus:border-[#BD4843] transition-all" />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="email" className="text-[13px] font-medium text-gray-700">Email</label>
              <input id="email" type="email" placeholder="you@example.com"
                className="w-full px-3.5 py-2.5 bg-[#F4F3F3] border border-[#e5e7eb] rounded-xl text-sm text-gray-900 placeholder:text-[#909898] focus:outline-none focus:ring-2 focus:ring-[#BD4843]/20 focus:border-[#BD4843] transition-all" />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="password" className="text-[13px] font-medium text-gray-700">Password</label>
              <input id="password" type="password"
                className="w-full px-3.5 py-2.5 bg-[#F4F3F3] border border-[#e5e7eb] rounded-xl text-sm text-gray-900 placeholder:text-[#909898] focus:outline-none focus:ring-2 focus:ring-[#BD4843]/20 focus:border-[#BD4843] transition-all" />
            </div>
            <div className="space-y-1.5">
              <label className="text-[13px] font-medium text-gray-700">I am a</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { value: "STUDENT", label: "Student" },
                  { value: "TEACHER", label: "Teacher" },
                ].map(({ value, label }) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setRole(value)}
                    className={`py-2.5 rounded-xl text-sm font-medium border transition-all ${
                      role === value
                        ? "bg-[#BD4843] text-white border-[#BD4843]"
                        : "bg-white text-gray-700 border-[#e5e7eb] hover:border-[#BD4843]"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <button type="submit" className="w-full py-2.5 bg-[#BD4843] text-white rounded-xl text-sm font-semibold hover:bg-[#A33D38] transition-colors">
              Create account
            </button>
          </form>

          <div className="my-5 flex items-center gap-3">
            <div className="flex-1 h-px bg-[#e5e7eb]" />
            <span className="text-[12px] text-[#909898]">or</span>
            <div className="flex-1 h-px bg-[#e5e7eb]" />
          </div>

          <div className="space-y-2.5">
            <button className="w-full py-2.5 bg-white border border-[#e5e7eb] rounded-xl text-sm text-gray-700 hover:bg-[#F4F3F3] transition-colors font-medium">
              Continue with Google
            </button>
          </div>
        </div>

        <p className="text-center text-sm text-[#909898] mt-6">
          Already have an account?{" "}
          <Link href="/login" className="text-[#BD4843] font-medium hover:underline">Log in</Link>
        </p>
      </div>
    </div>
  );
}
