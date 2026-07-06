"use client";

import { useEffect, useState } from "react";
import { PartyPopper, Share2, X } from "lucide-react";

export function OfferCelebration({ school, onClose }: { school: string; onClose: () => void }) {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => { setShow(false); onClose(); }, 8000);
    return () => clearTimeout(timer);
  }, [onClose]);

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30" onClick={onClose}>
      <div className="bg-white rounded-2xl p-8 text-center max-w-sm mx-4 shadow-2xl animate-bounce" onClick={e => e.stopPropagation()}>
        <PartyPopper className="h-12 w-12 text-amber-500 mx-auto mb-3" />
        <h2 className="text-xl font-bold text-zinc-900 mb-1">Congratulations!</h2>
        <p className="text-sm text-[#BD4843] font-semibold mb-4">You got into {school}!</p>
        <p className="text-[12px] text-zinc-400 mb-4">Your hard work paid off. This is just the beginning.</p>
        <div className="flex gap-2 justify-center">
          <button className="flex items-center gap-1 px-4 py-2 bg-[#BD4843] text-white rounded-xl text-[12px] font-medium hover:bg-[#A33D38]"><Share2 className="h-3.5 w-3.5" /> Share</button>
          <button onClick={onClose} className="px-4 py-2 border border-zinc-200 rounded-xl text-[12px] text-zinc-500 hover:bg-zinc-50"><X className="h-3.5 w-3.5" /></button>
        </div>
      </div>
    </div>
  );
}
