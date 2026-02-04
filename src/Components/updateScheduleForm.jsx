import axios from "axios";
import { useMemo, useState } from "react";
import { backendUrl } from "..";
import { toast } from "react-toastify";
import { data } from "react-router-dom";

const UpdateScheduleForm = ({ changeformStatus, allWorkers, loginUserData }) => {
    const [startTime, setStartTime] = useState("");
    const [workerId, setWorkerId] = useState()
    const [endTime, setEndTime] = useState("");

    /* -------- Helper -------- */
    const calculateMinutes = (start, end) => {
        if (!start || !end) return 0;

        const [sh, sm] = start.split(":").map(Number);
        const [eh, em] = end.split(":").map(Number);

        const startMin = sh * 60 + sm;
        const endMin = eh * 60 + em;

        return Math.max(0, endMin - startMin);
    };

    /* -------- Auto calculated total -------- */
    const totalMinutes = useMemo(
        () => calculateMinutes(startTime, endTime),
        [startTime, endTime]
    );

    const totalHoursLabel = useMemo(() => {
        const h = Math.floor(totalMinutes / 60);
        const m = totalMinutes % 60;
        if (!totalMinutes) return "0h";
        if (m === 0) return `${h}h`;
        return `${h}h ${m}m`;
    }, [totalMinutes]);


    const createshift = async () => {
        console.log(workerId)
        try {

            const data = await axios.post(`${backendUrl}/api/manager/shifts/createShift`, {
                workerId: workerId,
                startTime: startTime,
                endTime: endTime,
                days: 2,
                breakMunites: 0,
                isOff: "false"

            }, { withCredentials: true })

            toast.success("shift created");
            changeformStatus(false)

        }
        catch (error) {
            console.log(error.response)
            toast.error("something went wrong")
        }

    }


    return (
        <div className="absolute left-1/2 -translate-x-1/2 max-w-xl w-full bg-white p-6 rounded-xl shadow-md space-y-5">
            {/* Close */}
            <p
                className="cursor-pointer text-right text-gray-500 hover:text-red-500"
                onClick={() => changeformStatus(false)}
            >
                ✕
            </p>

            <h2 className="text-2xl font-semibold text-gray-800">
                Add Staff Schedule
            </h2>

            {/* Staff */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Choose Staff
                </label>

                <select
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2
             focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    onChange={(e) => {
                        setWorkerId(e.target.value)
                        console.log(e.target.value)
                    }}
                >
                    <option value="">Select staff</option>

                    {allWorkers.map((data) => (
                        <option key={data.workerId} value={data.workerId}>
                            {data.name}
                        </option>
                    ))}
                </select>

            </div>

            {/* Date */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Date
                </label>
                <input
                    type="date"
                    className="w-full rounded-lg border border-gray-300 px-4 py-2
                     focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
            </div>

            {/* Time */}
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Start Time
                    </label>
                    <input
                        type="time"
                        value={startTime}
                        onChange={(e) => setStartTime(e.target.value)}
                        className="w-full rounded-lg border border-gray-300 px-4 py-2
                       focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        End Time
                    </label>
                    <input
                        type="time"
                        value={endTime}
                        onChange={(e) => setEndTime(e.target.value)}
                        className="w-full rounded-lg border border-gray-300 px-4 py-2
                       focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                </div>
            </div>

            {/* Total Hours (Auto) */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Total Hours
                </label>
                <input
                    type="text"
                    disabled
                    value={totalHoursLabel}
                    className="w-full rounded-lg border border-gray-200 bg-gray-100 px-4 py-2
                     text-gray-700 cursor-not-allowed"
                />
            </div>

            {/* Notes */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Notes (optional)
                </label>
                <textarea
                    rows="3"
                    placeholder="Any extra details..."
                    className="w-full rounded-lg border border-gray-300 px-4 py-2
                     focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
            </div>

            {/* Submit */}
            <button
                onClick={createshift}
                type="submit"
                className="w-full py-3 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600
                   text-white font-semibold shadow-md
                   hover:from-indigo-600 hover:to-purple-700
                   active:scale-95 transition-all duration-200"
            >
                Save Schedule
            </button>
        </div>
    );
};

export default UpdateScheduleForm;
