"use client";

import { useState, useEffect, useCallback } from "react";
import { Bell, X, Check, AlertTriangle, Calendar, FileText, MessageSquare } from "lucide-react";
import Link from "next/link";

type Notification = {
  id: string;
  type: "deadline" | "grade" | "counseling" | "application" | "system";
  title: string;
  body: string;
  href?: string;
  read: boolean;
  createdAt: string;
};

const STORAGE_KEY = "comenius-notifications";

export function useNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setNotifications(JSON.parse(stored));
    } catch {}
  }, []);

  const save = (items: Notification[]) => {
    setNotifications(items);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items.slice(0, 50)));
  };

  const addNotification = useCallback((n: Omit<Notification, "id" | "read" | "createdAt">) => {
    const item: Notification = { ...n, id: Date.now().toString(), read: false, createdAt: new Date().toISOString() };
    setNotifications(prev => { const next = [item, ...prev]; localStorage.setItem(STORAGE_KEY, JSON.stringify(next.slice(0, 50))); return next; });
  }, []);

  const markRead = (id: string) => save(notifications.map(n => n.id === id ? { ...n, read: true } : n));
  const markAllRead = () => save(notifications.map(n => ({ ...n, read: true })));
  const unreadCount = notifications.filter(n => !n.read).length;

  return { notifications, unreadCount, showDropdown, setShowDropdown, addNotification, markRead, markAllRead };
}

const iconMap: Record<string, React.ReactNode> = {
  deadline: <Calendar className="h-3.5 w-3.5 text-red-500" />,
  grade: <FileText className="h-3.5 w-3.5 text-blue-500" />,
  counseling: <MessageSquare className="h-3.5 w-3.5 text-purple-500" />,
  application: <Check className="h-3.5 w-3.5 text-green-500" />,
  system: <AlertTriangle className="h-3.5 w-3.5 text-amber-500" />,
};

export function NotificationBell() {
  const { notifications, unreadCount, showDropdown, setShowDropdown, markRead, markAllRead } = useNotifications();

  return (
    <div className="relative">
      <button onClick={() => setShowDropdown(!showDropdown)} className="relative p-2 rounded-lg hover:bg-white/10 transition-colors text-white/70 hover:text-white">
        <Bell className="h-4 w-4" />
        {unreadCount > 0 && <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">{unreadCount > 9 ? "9+" : unreadCount}</span>}
      </button>
      {showDropdown && (
        <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl border border-zinc-200 shadow-lg z-50 max-h-96 overflow-y-auto">
          <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-100">
            <span className="text-[12px] font-semibold text-zinc-700">Notifications</span>
            {unreadCount > 0 && <button onClick={markAllRead} className="text-[11px] text-[#BD4843] hover:underline">Mark all read</button>}
          </div>
          {notifications.length === 0 ? (
            <p className="text-[12px] text-zinc-400 text-center py-8">No notifications yet</p>
          ) : (
            notifications.slice(0, 20).map(n => (
              <Link key={n.id} href={n.href || "#"} onClick={() => { markRead(n.id); setShowDropdown(false); }} className={`flex items-start gap-3 px-4 py-3 hover:bg-zinc-50 transition-colors ${!n.read ? "bg-[#FDF3F2]/50" : ""}`}>
                <span className="mt-0.5 shrink-0">{iconMap[n.type] || iconMap.system}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] font-medium text-zinc-700">{n.title}</p>
                  <p className="text-[11px] text-zinc-400 truncate">{n.body}</p>
                  <p className="text-[10px] text-zinc-300 mt-0.5">{new Date(n.createdAt).toLocaleDateString()}</p>
                </div>
                {!n.read && <span className="w-2 h-2 rounded-full bg-[#BD4843] shrink-0 mt-1.5" />}
              </Link>
            ))
          )}
        </div>
      )}
      {showDropdown && <div className="fixed inset-0 z-40" onClick={() => setShowDropdown(false)} />}
    </div>
  );
}
