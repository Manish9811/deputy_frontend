import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import { Context } from "../GlobalContext/GlobalContext";
import axios from "axios";
import { backendUrl } from "..";
import { toast } from "react-toastify";
import CameraUpload from "./CameraUpload";
import { Link } from "react-router-dom";

/* ---------------------------------- Utils --------------------------------- */

const LS_KEY = "deputy_demo_session_v1";

const pad2 = (n) => String(n).padStart(2, "0");

const formatTime = (date) => {
  if (!date) return "-";
  const d = new Date(date);
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())}:${pad2(
    d.getSeconds()
  )}`;
};

const formatDateTime = (date) => {
  if (!date) return "-";
  const d = new Date(date);
  return `${d.toLocaleDateString()} ${formatTime(d)}`;
};

const getTodayScheduledStart = (minutes) => {
  const now = new Date();
  const start = new Date(now);
  start.setHours(Math.floor(minutes / 60), minutes % 60, 0, 0);
  return start;
};

const msToHMS = (ms) => {
  if (ms <= 0) return "0m";
  const s = Math.floor(ms / 1000);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  if (h > 0) return `${h}h ${m}m ${sec}s`;
  if (m > 0) return `${m}m ${sec}s`;
  return `${sec}s`;
};

/* -------------------------------- Component -------------------------------- */

export default function Home() {
  const { loginUserData } = useContext(Context);


  const scheduledStartMinutes = 9 * 60; // 09:00
  const scheduledStart = useMemo(
    () => getTodayScheduledStart(scheduledStartMinutes),
    [scheduledStartMinutes]
  );

  const [now, setNow] = useState(new Date());
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [signInAt, setSignInAt] = useState(null);
  const [signOutAt, setSignOutAt] = useState(null);

  /* --------------------------- Local Storage Sync --------------------------- */

  useEffect(() => {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return;
    try {
      const data = JSON.parse(raw);
      setIsSignedIn(Boolean(data.isSignedIn));
      setSignInAt(data.signInAt ?? null);
      setSignOutAt(data.signOutAt ?? null);
    } catch {}
  }, []);

  useEffect(() => {
    localStorage.setItem(
      LS_KEY,
      JSON.stringify({ isSignedIn, signInAt, signOutAt })
    );
  }, [isSignedIn, signInAt, signOutAt]);

  /* ------------------------------- Live Clock ------------------------------- */

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  /* --------------------------------- Stats --------------------------------- */

  const lateMs = useMemo(() => {
    if (!signInAt) return 0;
    return Math.max(
      0,
      new Date(signInAt).getTime() - scheduledStart.getTime()
    );
  }, [signInAt, scheduledStart]);

  const workedMs = useMemo(() => {
    if (!signInAt) return 0;
    const start = new Date(signInAt).getTime();
    const end = signOutAt
      ? new Date(signOutAt).getTime()
      : now.getTime();
    return Math.max(0, end - start);
  }, [signInAt, signOutAt, now]);

  /* -------------------------------- Handlers -------------------------------- */

 const handleSignIn = async () => {
      toast.error("You can't sign in from this device")
  };

  const handleSignOut = async () => {
          toast.error("You can't sign out from this device")
  };

  const status = isSignedIn ? "Signed In" : "Signed Out";

  /* ---------------------------------- JSX ---------------------------------- */

  return (

    <>

    {loginUserData?.role == "admin" && <Link to='/clockAuth'>Go to clockin page</Link>}
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 text-gray-900">
      {/* Top Bar */}
      <div className="sticky top-0 z-10 bg-white/70 backdrop-blur border-b">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="h-11 w-11 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white grid place-items-center font-bold">
              TS
            </div>
            <div>
              <p className="font-semibold">Welcome, {loginUserData.name}</p>
              <p className="text-xs text-gray-500">Shift Dashboard</p>
            </div>
          </div>

          <div className="text-right">
            <p className="text-xs text-gray-500">Current Time</p>
            <p className="font-mono text-sm">{formatDateTime(now)}</p>
          </div>
        </div>
      </div>

      {/* Main */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="relative overflow-hidden rounded-3xl bg-white/80 backdrop-blur-xl border border-white/60 shadow-[0_30px_80px_rgba(0,0,0,0.15)] p-10">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500" />

          {/* Header */}
          <div className="flex justify-between items-start mb-8">
            <div>
              <h1 className="text-2xl font-bold">Clock In / Out</h1>
              <p className="text-gray-500 text-sm mt-1">
                Track your work hours effortlessly
              </p>
            </div>

            <span
              className={`px-4 py-1 rounded-full text-xs font-semibold ${
                isSignedIn
                  ? "bg-green-100 text-green-700"
                  : "bg-gray-200 text-gray-700"
              }`}
            >
              {status}
            </span>
          </div>

          {/* Action Button */}
          {!isSignedIn ? (
            <button
              onClick={handleSignIn}
              className="w-full rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 py-5 text-xl font-bold text-white shadow-lg shadow-blue-500/30 transition hover:scale-[1.02]"
            >
              Sign In
            </button>
          ) : (
            <button
              onClick={handleSignOut}
              className="w-full rounded-2xl bg-gradient-to-r from-red-500 to-rose-600 py-5 text-xl font-bold text-white shadow-lg shadow-red-500/30 transition hover:scale-[1.02]"
            >
              Sign Out
            </button>
          )}

          <p className="mt-10 text-center text-xs font-semibold tracking-widest text-gray-500 uppercase">
            Previous Work Details : 
          </p>

          {/* Stats */}
          <div className="mt-6 space-y-3">
            <Row label="Scheduled Start" value={formatTime(scheduledStart)} />
            <Row label="Sign In Time" value={formatDateTime(signInAt)} />
            <Row label="Sign Out Time" value={formatDateTime(signOutAt)} />

            {signInAt && (
              <>
                <Row
                  label="Late By"
                  value={lateMs > 0 ? msToHMS(lateMs) : "On time ✅"}
                  tone={lateMs > 0 ? "bad" : "good"}
                />
                <Row
                  label="Worked Duration"
                  value={msToHMS(workedMs)}
                  tone="good"
                />
              </>
            )}
          </div>
        </div>
      </div>
    </div>
    </>
  );
}

/* ------------------------------ UI Helpers ------------------------------ */

function Row({ label, value, tone = "neutral" }) {
  const toneClass =
    tone === "good"
      ? "text-green-700"
      : tone === "bad"
      ? "text-red-600"
      : "text-gray-900";

  return (
    <div className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
      <p className="text-sm text-gray-500">{label}</p>
      <p className={`text-sm font-semibold ${toneClass}`}>{value}</p>
    </div>
    
  );
}
