import React, { useMemo, useState } from "react";

function pad2(n) {
    return String(n).padStart(2, "0");
}

function formatDateParts(isoDate) {
    // isoDate: "2026-01-30"
    const d = new Date(isoDate + "T00:00:00");
    const dayName = d.toLocaleDateString(undefined, { weekday: "long" });
    const monthName = d.toLocaleDateString(undefined, { month: "short" });
    const day = d.getDate();
    const year = d.getFullYear();
    return { dayName, monthName, day, year };
}

function timeToMinutes(t) {
    // "09:30" -> minutes
    const [h, m] = t.split(":").map(Number);
    return h * 60 + m;
}

function minutesToHoursLabel(mins) {
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    if (h === 0) return `${m}m`;
    if (m === 0) return `${h}h`;
    return `${h}h ${m}m`;
}

function calcShiftMinutes(start, end) {
    // start/end "HH:MM"
    const s = timeToMinutes(start);
    const e = timeToMinutes(end);
    // simple assumption: same day, end is after start
    return Math.max(0, e - s);
}

function StatusBadge({ status }) {
    const map = {
        Approved: "bg-green-100 text-green-700 border-green-200",
        Pending: "bg-yellow-100 text-yellow-700 border-yellow-200",
        Rejected: "bg-red-100 text-red-700 border-red-200",
    };
    return (
        <span
            className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold ${map[status] || "bg-gray-100 text-gray-700 border-gray-200"
                }`}
        >
            {status}
        </span>
    );
}

export default function WorkingHours() {
    // Demo data (replace with your API later)
    const [rows] = useState([
        {
            id: "t1",
            date: "2026-01-27",
            place: "Parramatta Store",
            startTime: "11:30",
            endTime: "16:00",
            status: "Approved",
        },
        {
            id: "t2",
            date: "2026-01-28",
            place: "Parramatta Store",
            startTime: "11:30",
            endTime: "16:00",
            status: "Pending",
        },
        {
            id: "t3",
            date: "2026-01-29",
            place: "Auburn Site",
            startTime: "10:00",
            endTime: "15:30",
            status: "Approved",
        },
        {
            id: "t4",
            date: "2026-01-30",
            place: "Chester Hill Site",
            startTime: "12:00",
            endTime: "16:00",
            status: "Rejected",
        },
    ]);

    // Filters
    const today = new Date();
    const [year, setYear] = useState(String(today.getFullYear()));
    const [month, setMonth] = useState(String(today.getMonth() + 1)); // 1-12

    const availableYears = useMemo(() => {
        const set = new Set(rows.map((r) => String(new Date(r.date).getFullYear())));
        return Array.from(set).sort();
    }, [rows]);

    const filtered = useMemo(() => {
        return rows
            .filter((r) => {
                const d = new Date(r.date + "T00:00:00");
                const y = String(d.getFullYear());
                const m = String(d.getMonth() + 1);
                return y === year && m === month;
            })
            .map((r) => {
                const minutes = calcShiftMinutes(r.startTime, r.endTime);
                return { ...r, minutes };
            })
            .sort((a, b) => (a.date > b.date ? -1 : 1));
    }, [rows, year, month]);

    const totals = useMemo(() => {
        const totalMin = filtered.reduce((sum, r) => sum + r.minutes, 0);
        const approvedMin = filtered
            .filter((r) => r.status === "Approved")
            .reduce((sum, r) => sum + r.minutes, 0);
        const pendingMin = filtered
            .filter((r) => r.status === "Pending")
            .reduce((sum, r) => sum + r.minutes, 0);
        return { totalMin, approvedMin, pendingMin };
    }, [filtered]);

    // Simple weekly grouping (ISO week-ish: uses local week boundaries)
    const byWeek = useMemo(() => {
        const map = new Map();
        for (const r of filtered) {
            const d = new Date(r.date + "T00:00:00");
            const weekStart = new Date(d);
            const day = weekStart.getDay(); // 0 Sun..6 Sat
            const diff = (day + 6) % 7; // make Monday start (0)
            weekStart.setDate(weekStart.getDate() - diff);

            const key = weekStart.toISOString().slice(0, 10);
            map.set(key, (map.get(key) || 0) + r.minutes);
        }
        return Array.from(map.entries())
            .map(([weekStart, minutes]) => ({ weekStart, minutes }))
            .sort((a, b) => (a.weekStart > b.weekStart ? -1 : 1));
    }, [filtered]);

    return (
        <div className="px-4 py-6">

            {/* Desktop table */}
            <div className="mt-6 hidden md:block bg-white rounded-2xl border shadow-sm overflow-hidden">
                <div className="px-5 py-4 border-b">
                    <p className="font-semibold">Timesheets</p>
                    <p className="text-sm text-gray-500">All shifts for selected month</p>
                </div>

                <table className="w-full">
                    <thead className="bg-gray-50">
                        <tr className="text-left text-xs uppercase tracking-wide text-gray-500">
                            <th className="px-5 py-3">Day</th>
                            <th className="px-5 py-3">Date</th>
                            <th className="px-5 py-3">Place</th>
                            <th className="px-5 py-3">Start</th>
                            <th className="px-5 py-3">End</th>
                            <th className="px-5 py-3">Hours</th>
                            <th className="px-5 py-3">Status</th>
                        </tr>
                    </thead>

                    <tbody>
                        {filtered.length === 0 ? (
                            <tr>
                                <td className="px-5 py-6 text-sm text-gray-500" colSpan={7}>
                                    No shifts found for this month.
                                </td>
                            </tr>
                        ) : (
                            filtered.map((r) => {
                                const { dayName, monthName, day, year } = formatDateParts(r.date);
                                return (
                                    <tr key={r.id} className="border-t">
                                        <td className="px-5 py-4 text-sm font-medium">{dayName}</td>
                                        <td className="px-5 py-4 text-sm text-gray-700">
                                            {monthName} {day}, {year}
                                        </td>
                                        <td className="px-5 py-4 text-sm text-gray-700">{r.place}</td>
                                        <td className="px-5 py-4 text-sm font-mono">{r.startTime}</td>
                                        <td className="px-5 py-4 text-sm font-mono">{r.endTime}</td>
                                        <td className="px-5 py-4 text-sm font-semibold">
                                            {minutesToHoursLabel(r.minutes)}
                                        </td>
                                        <td className="px-5 py-4">
                                            <StatusBadge status={r.status} />
                                        </td>
                                    </tr>
                                );
                            })
                        )}
                    </tbody>
                </table>
            </div>

            {/* Mobile cards */}
            <div className="mt-6 md:hidden space-y-3">
                {filtered.length === 0 ? (
                    <div className="bg-white rounded-2xl border shadow-sm p-4 text-sm text-gray-500">
                        No shifts found for this month.
                    </div>
                ) : (
                    filtered.map((r) => {
                        const { dayName, monthName, day, year } = formatDateParts(r.date);
                        return (
                            <div key={r.id} className="bg-white rounded-2xl border shadow-sm p-4">
                                <div className="flex items-start justify-between gap-3">
                                    <div>
                                        <p className="font-semibold text-gray-900">{dayName}</p>
                                        <p className="text-sm text-gray-500">
                                            {monthName} {day}, {year}
                                        </p>
                                    </div>
                                    <StatusBadge status={r.status} />
                                </div>

                                <div className="mt-3 grid grid-cols-2 gap-3">
                                    <Info label="Place" value={r.place} />
                                    <Info label="Hours" value={minutesToHoursLabel(r.minutes)} />
                                    <Info label="Start" value={r.startTime} mono />
                                    <Info label="End" value={r.endTime} mono />
                                </div>
                            </div>
                        );
                    })
                )}
            </div>
        </div>
    );
}

function MiniStat({ title, value }) {
    return (
        <div className="rounded-2xl border border-gray-200 bg-white px-3 py-2">
            <p className="text-[11px] text-gray-500">{title}</p>
            <p className="font-semibold text-gray-900">{value}</p>
        </div>
    );
}

function Info({ label, value, mono }) {
    return (
        <div className="rounded-xl bg-gray-50 p-3 border border-gray-200">
            <p className="text-[11px] text-gray-500">{label}</p>
            <p className={`mt-1 text-sm font-semibold ${mono ? "font-mono" : ""}`}>
                {value}
            </p>
        </div>
    );
}
