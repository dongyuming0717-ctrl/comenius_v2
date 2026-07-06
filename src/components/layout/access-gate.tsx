"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";

export function AccessGate({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [authorized, setAuthorized] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const getCookie = (name: string) => {
      const match = document.cookie.match(new RegExp(`(^| )${name}=([^;]+)`));
      return match ? match[2] : null;
    };
    const token = getCookie("demo_access");
    const userId = getCookie("demo_user");
    if ((token === "granted" || token === "preview") && userId) {
      setAuthorized(true);
    } else {
      const loginUrl = `/login?redirect=${encodeURIComponent(pathname)}`;
      router.replace(loginUrl);
    }
    setChecking(false);
  }, [pathname, router]);

  if (checking) {
    return (
      <div className="flex items-center justify-center h-screen bg-[#F4F3F3]">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-[#BD4843] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-sm text-zinc-400">Verifying access...</p>
        </div>
      </div>
    );
  }

  if (!authorized) return null;
  return <>{children}</>;
}
