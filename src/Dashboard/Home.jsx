import React, { useEffect, useMemo, useState } from "react";

/**
 * Simple Deputy-like Home Page (Frontend only)
 * - Uses localStorage to persist session + times
 * - No backend needed
 */

const LS_KEY = "deputy_demo_session_v1";

function pad2(n) {
    return String(n).padStart(2, "0");
}

function formatTime(date) {
    if (!date) return "-";
    const d = new Date(date);
    return `${pad2(d.getHours())}:${pad2(d.getMinutes())}:${pad2(d.getSeconds())}`;
}

function formatDateTime(date) {
    if (!date) return "-";
    const d = new Date(date);
    return `${d.toLocaleDateString()} ${formatTime(d)}`;
}

// scheduledStartMinutes = 9:00 => 9*60
function getTodayScheduledStart(scheduledStartMinutes) {
    const now = new Date();
    const start = new Date(now);
    start.setHours(Math.floor(scheduledStartMinutes / 60), scheduledStartMinutes % 60, 0, 0);
    return start;
}

function msToHMS(ms) {
    if (ms <= 0) return "0m";
    const totalSec = Math.floor(ms / 1000);
    const h = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    if (h > 0) return `${h}h ${m}m ${s}s`;
    if (m > 0) return `${m}m ${s}s`;
    return `${s}s`;
}

export default function Home() {
    // Change this to whatever you want (e.g. 11:30 => 690)
    const scheduledStartMinutes = 9 * 60; // 09:00
    const scheduledStart = useMemo(
        () => getTodayScheduledStart(scheduledStartMinutes),
        [scheduledStartMinutes]
    );

    const [now, setNow] = useState(new Date());

    // session data
    const [isSignedIn, setIsSignedIn] = useState(false);
    const [signInAt, setSignInAt] = useState(null);
    const [signOutAt, setSignOutAt] = useState(null);

    // Load from localStorage on start
    useEffect(() => {
        const raw = localStorage.getItem(LS_KEY);
        if (raw) {
            try {
                const data = JSON.parse(raw);
                setIsSignedIn(Boolean(data.isSignedIn));
                setSignInAt(data.signInAt ?? null);
                setSignOutAt(data.signOutAt ?? null);
            } catch {
                // ignore bad data
            }
        }
    }, []);

    // Save to localStorage whenever state changes
    useEffect(() => {
        localStorage.setItem(
            LS_KEY,
            JSON.stringify({ isSignedIn, signInAt, signOutAt })
        );
    }, [isSignedIn, signInAt, signOutAt]);

    // Live clock
    useEffect(() => {
        const t = setInterval(() => setNow(new Date()), 1000);
        return () => clearInterval(t);
    }, []);

    const lateMs = useMemo(() => {
        if (!signInAt) return 0;
        const si = new Date(signInAt);
        return Math.max(0, si.getTime() - scheduledStart.getTime());
    }, [signInAt, scheduledStart]);

    const workedMs = useMemo(() => {
        if (!signInAt) return 0;
        const start = new Date(signInAt).getTime();
        const end = (signOutAt ? new Date(signOutAt).getTime() : now.getTime());
        return Math.max(0, end - start);
    }, [signInAt, signOutAt, now]);

    const handleSignIn = () => {
        const t = new Date();
        setIsSignedIn(true);
        setSignInAt(t.toISOString());
        setSignOutAt(null);
    };

    const handleSignOut = () => {
        const t = new Date();
        setIsSignedIn(false);
        setSignOutAt(t.toISOString());
    };

    const reset = () => {
        localStorage.removeItem(LS_KEY);
        setIsSignedIn(false);
        setSignInAt(null);
        setSignOutAt(null);
    };

    const status = isSignedIn ? "Signed In" : "Signed Out";

    return (
        <div className="min-h-screen bg-gray-50 text-gray-900">
            {/* Top bar */}
            <div className="border-b bg-white">
                <div className="mx-auto max-w-5xl px-4 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-2xl bg-blue-600 text-white grid place-items-center font-bold">
                            D
                        </div>
                        <div>
                            <p className="font-semibold leading-tight">Deputy Clone</p>
                            <p className="text-xs text-gray-500 leading-tight">
                                Home • Shift Clock
                            </p>
                        </div>
                    </div>

                    <div className="text-right">
                        <p className="text-xs text-gray-500">Current time</p>
                        <p className="font-mono text-sm">{formatDateTime(now)}</p>
                    </div>
                </div>
            </div>

            {/* Main */}
            <div className="mx-auto max-w-5xl px-4 py-8">
                <div className="grid md:grid-cols-2 gap-6">
                    {/* Clock Card */}
                    <div className="bg-white rounded-2xl shadow-sm border p-6">
                        <div className="flex items-start justify-between">
                            <div>
                                <h1 className="text-xl font-bold">Clock In / Out</h1>
                                <p className="text-sm text-gray-500 mt-1">
                                    Simple front-end demo (no backend)
                                </p>
                            </div>

                            <span
                                className={`px-3 py-1 rounded-full text-xs font-medium ${isSignedIn
                                        ? "bg-green-100 text-green-700"
                                        : "bg-gray-100 text-gray-700"
                                    }`}
                            >
                                {status}
                            </span>
                        </div>

                        {/* Animated button */}
                        <div className="mt-6">
                            {!isSignedIn ? (
                                <button
                                    onClick={handleSignIn}
                                    className="w-full rounded-2xl bg-blue-600 text-white py-4 font-semibold text-lg
                             transition active:scale-[0.98] hover:bg-blue-700
                             animate-[pulse_2s_ease-in-out_infinite]"
                                >
                                    Sign In
                                </button>
                            ) : (
                                <button
                                    onClick={handleSignOut}
                                    className="w-full rounded-2xl bg-red-600 text-white py-4 font-semibold text-lg
                             transition active:scale-[0.98] hover:bg-red-700
                             animate-[pulse_2s_ease-in-out_infinite]"
                                >
                                    Sign Out
                                </button>
                            )}

                            <button
                                onClick={reset}
                                className="mt-3 w-full rounded-2xl border border-gray-200 py-3 text-sm font-medium
                           hover:bg-gray-50 transition"
                            >
                                Reset demo
                            </button>
                        </div>

                        {/* Info */}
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
                                        label="Worked"
                                        value={msToHMS(workedMs)}
                                        tone={isSignedIn ? "good" : "neutral"}
                                    />
                                </>
                            )}
                        </div>
                    </div>

                    {/* Shift Summary Card */}
                    <div className="bg-white rounded-2xl shadow-sm border p-6">
                        <h2 className="text-lg font-bold">Today’s Shift</h2>
                        <p className="text-sm text-gray-500 mt-1">
                            Example layout like Deputy
                        </p>

                        <div className="mt-6 rounded-2xl border border-gray-200 p-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="font-semibold">Morning Shift</p>
                                    <p className="text-sm text-gray-500">
                                        Start: {formatTime(scheduledStart)} • Duration: 8h (example)
                                    </p>
                                </div>
                                <div className="text-right">
                                    <p className="text-xs text-gray-500">Status</p>
                                    <p className="font-semibold">
                                        {isSignedIn ? "Working" : signOutAt ? "Completed" : "Not started"}
                                    </p>
                                </div>
                            </div>

                            <div className="mt-4 grid grid-cols-3 gap-3">
                                <MiniStat title="Start" value={formatTime(scheduledStart)} />
                                <MiniStat title="Late" value={signInAt ? (lateMs > 0 ? msToHMS(lateMs) : "0m") : "-"} />
                                <MiniStat title="Worked" value={signInAt ? msToHMS(workedMs) : "-"} />
                            </div>
                        </div>

                        <div className="mt-6 rounded-2xl bg-gray-50 p-4">
                            <p className="text-sm text-gray-700 font-medium">How it works</p>
                            <ul className="mt-2 text-sm text-gray-600 space-y-1 list-disc pl-5">
                                <li>Click Sign In → saves sign-in time</li>
                                <li>Late is calculated from scheduled start</li>
                                <li>Click Sign Out → saves sign-out + total time</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

/* Small UI helpers */

function Row({ label, value, tone = "neutral" }) {
    const toneClass =
        tone === "good"
            ? "text-green-700"
            : tone === "bad"
                ? "text-red-600"
                : "text-gray-900";

    return (
        <div className="flex items-center justify-between gap-4">
            <p className="text-sm text-gray-500">{label}</p>
            <p className={`text-sm font-semibold ${toneClass}`}>{value}</p>
        </div>
    );
}

function MiniStat({ title, value }) {
    return (
        <div className="rounded-xl border border-gray-200 bg-white p-3">
            <p className="text-xs text-gray-500">{title}</p>
            <p className="mt-1 font-semibold">{value}</p>
        </div>
    );
}
