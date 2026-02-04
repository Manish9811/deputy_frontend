import React, { useContext, useEffect, useMemo, useState } from "react";
import { Context } from "../GlobalContext/GlobalContext";
import UpdateScheduleForm from "../Components/updateScheduleForm";
import { toast } from "react-toastify";
import axios, { all } from "axios";
import { backendUrl } from "..";

/* -------------------- Helpers -------------------- */

function formatDateParts(isoDate) {
    const d = new Date(isoDate + "T00:00:00");
    return {
        dayName: d.toLocaleDateString(undefined, { weekday: "long" }),
        monthName: d.toLocaleDateString(undefined, { month: "short" }),
        day: d.getDate(),
        year: d.getFullYear(),
    };
}

function timeToMinutes(t) {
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

/* -------------------- UI Components -------------------- */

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

/* -------------------- Main Component -------------------- */

export default function StaffSchedule() {
    const [allWorkers, setAllworkers] = useState([]);
    const [isWorkers, setIsWorkers] = useState(false);
    const [allShifts, setAllShifts] = useState([])

    useEffect(() => {

        async function fetchUsers() {
            try {
                const fetchingWorkers = await axios.get(`${backendUrl}/api/manager/shifts/viewAllWorkers`, { withCredentials: true });
                setAllworkers(() => [...fetchingWorkers.data.message])
                console.log(fetchingWorkers.data.message.length)
                if (fetchingWorkers.data.message.length >= 1) return setIsWorkers(true)
                else return setIsWorkers(false)

            }
            catch (err) {
                toast.error("Something went wrong")
            }
        }
        loginUserData.role == "admin" && fetchUsers()
    }, [])

    useEffect(() => {

        async function fetchWorkersShift() {
            try {
                const fetchingWorkers = await axios.get(`${backendUrl}/api/shifts/getUpcomingShift`, { withCredentials: true });
                console.log(fetchingWorkers.data.message);
                setAllShifts(() => [...fetchingWorkers.data.message])

            }
            catch (err) {
                console.log(err.response)
                toast.error("Something went wrong")
            }
        }
        fetchWorkersShift()
    }, [])

    const { loginUserData, schedules = [] } = useContext(Context);
    const [showForm, setShowForm] = useState(false);

    // Example filter (customize as needed)
    const filtered = useMemo(() => {
        return schedules.map((s) => ({
            ...s,
            minutes: timeToMinutes(s.endTime) - timeToMinutes(s.startTime),
        }));
    }, [schedules]);

    return (
        <div className="px-4 py-6">
            {showForm && (
                <UpdateScheduleForm changeformStatus={setShowForm} allWorkers={allWorkers} />
            )}

            {/* Admin Button */}
            {loginUserData?.role === "admin" && (
                <button
                    onClick={() => {
                        if (!isWorkers) return toast.error("Workers not found")
                        else setShowForm(true)
                    }}
                    className="px-6 py-3 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 
                     text-white font-semibold shadow-md 
                     hover:from-indigo-600 hover:to-purple-700 
                     hover:shadow-lg 
                     active:scale-95 
                     transition-all duration-200"
                >
                    Add staff schedule
                </button>
            )}

            {/* ---------------- Desktop Table ---------------- */}
            <div className="mt-6 hidden md:block bg-white rounded-2xl border shadow-sm overflow-hidden">
                <div className="px-5 py-4 border-b">
                    <p className="font-semibold">Timesheets</p>
                    <p className="text-sm text-gray-500">
                        All shifts for selected period
                    </p>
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
                        {allShifts.length === 0 ? (
                            <tr>
                                <td colSpan={7} className="px-5 py-6 text-sm text-gray-500">
                                    No shifts found.
                                </td>
                            </tr>
                        ) : (
                            allShifts.map((r) => {
                                const dateStr = r.createdAt;
                                const d = new Date(dateStr);

                                // UTC values (because the string ends with Z)
                                const year = d.getUTCFullYear();
                                const month = d.getUTCMonth() + 1; // 0-based, so add 1
                                const day = d.getUTCDate();
                                const hours = d.getUTCHours();

                              

                                return (
                                    <tr key={r.id} className="border-t">
                                        <td className="px-5 py-4 font-medium">{day}</td>
                                        <td className="px-5 py-4 text-gray-700">
                                            {month} : {day} : {year}
                                        </td>
                                        <td className="px-5 py-4">{r.workplace}</td>
                                        <td className="px-5 py-4 font-mono">{r.startTime}</td>
                                        <td className="px-5 py-4 font-mono">{r.endTime}</td>
                                        <td className="px-5 py-4 font-semibold">
                                            {minutesToHoursLabel(r.minutes)}
                                        </td>
                                        <td className="px-5 py-4">
                                            <StatusBadge status={"Upcoming shift"} />
                                        </td>
                                    </tr>
                                );
                            })
                        )}
                    </tbody>
                </table>
            </div>

            {/* ---------------- Mobile Cards ---------------- */}
            <div className="mt-6 md:hidden space-y-3">
                {filtered.map((r) => {
                    const { dayName, monthName, day, year } =
                        formatDateParts(r.date);

                    return (
                        <div
                            key={r.id}
                            className="bg-white rounded-2xl border shadow-sm p-4"
                        >
                            <div className="flex justify-between">
                                <div>
                                    <p className="font-semibold">{dayName}</p>
                                    <p className="text-sm text-gray-500">
                                        {monthName} {day}, {year}
                                    </p>
                                </div>
                                <StatusBadge status={r.status} />
                            </div>

                            <div className="mt-3 grid grid-cols-2 gap-3">
                                <Info label="Place" value={r.place} />
                                <Info
                                    label="Hours"
                                    value={minutesToHoursLabel(r.minutes)}
                                />
                                <Info label="Start" value={r.startTime} mono />
                                <Info label="End" value={r.endTime} mono />
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
