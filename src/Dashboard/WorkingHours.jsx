import React, { useContext, useEffect, useMemo, useState } from "react";
import { Context } from "../GlobalContext/GlobalContext";
import axios from "axios";
import { backendUrl } from "..";
import { toast } from "react-toastify";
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
    const { loginUserData } = useContext(Context);
    const isAdmin = loginUserData.role == 'admin' ? true : false

    // Demo data (replace with your API later)
    const [rows, setRows] = useState([]);

    useEffect(() => {
        async function shifts() {

            if (!isAdmin) {
                try {
                    const getData = await axios.get(`${backendUrl}/api/shifts/viewShifts`, { withCredentials: true });
                    setRows(getData.response.message)
                }
                catch (e) {
                    console.log(e.data)
                }
            }
            else {
                try {
                    const getData = await axios.get(`${backendUrl}/api/manager/shifts/viewAllWorkersShift`, { withCredentials: true });
                    setRows(getData.data.message)
                    console.log(getData.data.message)
                }
                catch (e) {
                    console.log(e)
                }
            }
        }

        shifts()

    }, [])

    const approveWork = async (id) => {

        try {
            const approve = await axios.post(`${backendUrl}/api/manager/shifts/approveWorkerShift`, {
                shiftId: id
            }, { withCredentials: true })
            toast.success("approved")
        }
        catch (e) {
            console.log(e)
        }
    }

    const rejectWork = async (id) => { 
         try {
            const approve = await axios.post(`${backendUrl}/api/manager/shifts/notApproveWorkerShift`, {
                shiftId: id
            }, { withCredentials: true })
            toast.error("work rejected ")
        }
        catch (e) {
            console.log(e)
        }
    }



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
                        {rows.length === 0 ? (
                            <tr>
                                <td className="px-5 py-6 text-sm text-gray-500" colSpan={7}>
                                    No shifts found for this month.
                                </td>
                            </tr>
                        ) : (
                            rows.map((r) => {
                                const raw = r.clockIn;
                                const clockOut = r ? r.clockOut : false

                                const iso = raw
                                    .replace(" ", "T")
                                    .replace("+00", "Z");

                                const clockOutIso = clockOut && clockOut
                                    .replace(" ", "T")
                                    .replace("+00", "Z");

                                const date = new Date(iso);
                                const clockOutDate = new Date(clockOutIso)


                                const year = date.getUTCFullYear();      // 2026
                                const month = date.getUTCMonth() + 1;    // 1 (January)
                                const day = date.getUTCDate();           // 30

                                const hours = date.getUTCHours();        // 15
                                const minutes = date.getUTCMinutes();    // 10
                                const seconds = date.getUTCSeconds();    // 54

                                const clockOutHour = clockOutDate.getUTCHours();        // 15
                                const clockOutMinute = clockOutDate.getUTCMinutes();    // 10
                                const clockOutSecond = clockOutDate.getUTCSeconds();

                                return (
                                    <tr key={r.id} className="border-t">
                                        <td className="px-5 py-4 text-sm font-medium">{r.userName?r.userName:"Name not found"}</td>
                                        <td className="px-5 py-4 text-sm text-gray-700">
                                            {year} : {month} : {day}
                                        </td>
                                        <td className="px-5 py-4 text-sm text-gray-700">{r.workplaceId}</td>
                                        <td className="px-5 py-4 text-sm font-mono">{hours}:{minutes}:{seconds} </td>
                                        {clockOut ? <td className="px-5 py-4 text-sm font-mono">{clockOutHour}:{clockOutMinute}:{clockOutSecond}</td> : <td className="animate-pulse text-amber-600 font-semibold">
                                            Pending
                                        </td>}
                                        {clockOut ? <td className="px-5 py-4 text-sm font-semibold">
                                            {r.totalHours}
                                        </td> : <td className="animate-pulse text-amber-600 font-semibold">
                                            Pending
                                        </td>}
                                        <td className="px-5 py-4">
                                            {
                                                isAdmin ? <>

                                                    {


                                                        r.managerApprovalStatus === "approved" ? r.managerApprovalStatus :
                                                        r.managerApprovalStatus === 'work rejected' ? r.managerApprovalStatus:


                                                            <button onClick={() => rejectWork(r.id)}
                                                                className="
    inline-flex items-center justify-center gap-1
    px-3 py-1.5 sm:px-4 sm:py-2
    rounded-lg
    text-xs sm:text-sm font-semibold
    text-white
    bg-gradient-to-r from-red-500 to-rose-600
    shadow-md shadow-red-500/30
    transition-all duration-200
    hover:shadow-lg hover:shadow-red-500/40 hover:scale-[1.03]
    active:scale-[0.95]
    focus:outline-none focus:ring-2 focus:ring-red-500/40
  "
                                                            >
                                                                Not Approve
                                                            </button>
                                                    }
                                                    {isAdmin && r.managerApprovalStatus != 'approved' && <button onClick={() => approveWork(r.id)}

                                                        className="
    inline-flex items-center justify-center gap-1
    px-3 py-1.5 sm:px-4 sm:py-2 ml-2
    rounded-lg
    text-xs sm:text-sm font-semibold
    text-white
    bg-gradient-to-r from-green-500 to-blue-600
    shadow-md shadow-green-500/30
    transition-all duration-200
    hover:shadow-lg hover:shadow-red-500/40 hover:scale-[1.03]
    active:scale-[0.95]
    focus:outline-none focus:ring-2 focus:ring-green-500/40
  "
                                                    >
                                                        Approve
                                                    </button>}</> : r.managerApprovalStatus
                                            }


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
                {rows.length === 0 ? (
                    <div className="bg-white rounded-2xl border shadow-sm p-4 text-sm text-gray-500">
                        No shifts found for this month.
                    </div>
                ) : (
                    rows.map((r) => {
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
