
import {
    faTrash,
    faMagnifyingGlass,
    faCalendarDays,
} from "@fortawesome/free-solid-svg-icons";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Sidebar from "../../Components/Sidebar";

export default function ManageSlots() {

    const slots = [
        {
            id: 1,
            doctor: "Dr. Ahmed Hassan",
            date: "Mar 11, 2026",
            start: "9:00 AM",
            end: "10:00 AM",
            duration: "60 min",
            status: "Available",
            avatar: "👨‍⚕️",
        },
        {
            id: 2,
            doctor: "Dr. Ahmed Hassan",
            date: "Mar 11, 2026",
            start: "10:00 AM",
            end: "11:00 AM",
            duration: "60 min",
            status: "Booked",
            avatar: "👨‍⚕️",
        },
        {
            id: 3,
            doctor: "Dr. Ahmed Hassan",
            date: "Mar 11, 2026",
            start: "11:00 AM",
            end: "12:00 PM",
            duration: "60 min",
            status: "Available",
            avatar: "👨‍⚕️",
        },
        {
            id: 4,
            doctor: "Dr. Sara El-Masry",
            date: "Mar 11, 2026",
            start: "2:00 PM",
            end: "3:00 PM",
            duration: "60 min",
            status: "Available",
            avatar: "👩‍⚕️",
        },
        {
            id: 5,
            doctor: "Dr. Sara El-Masry",
            date: "Mar 11, 2026",
            start: "3:00 PM",
            end: "4:00 PM",
            duration: "60 min",
            status: "Booked",
            avatar: "👩‍⚕️",
        },
        {
            id: 6,
            doctor: "Dr. Mohamed Farouk",
            date: "Mar 11, 2026",
            start: "10:00 AM",
            end: "11:00 AM",
            duration: "60 min",
            status: "Available",
            avatar: "👨‍⚕️",
        },
        {
            id: 7,
            doctor: "Dr. Karim Soliman",
            date: "Mar 11, 2026",
            start: "9:00 AM",
            end: "10:00 AM",
            duration: "60 min",
            status: "Available",
            avatar: "👨‍⚕️",
        },
    ];

    return (
        <section className="min-h-screen bg-[#F5F7FB] flex overflow-hidden">

            {/* ================= SIDEBAR ================= */}
            <Sidebar role={"Admin"} />


            {/* ================= MAIN CONTENT ================= */}
            <main className="flex-1 ">

                {/* ================= TOP NAVBAR ================= */}
                <header className="h-24 bg-white border-b border-gray-200 px-8 flex items-center justify-between">

                    {/* title */}
                    <div>
                        <h1 className="text-4xl font-bold text-[#081B35]">
                            Manage Time Slots
                        </h1>
                    </div>


                    {/* add button */}
                    <button className="bg-[#00E5C2] hover:bg-[#00C9AA] transition-all duration-300 px-6 py-3 rounded-2xl font-semibold text-[#081B35] shadow-md">
                        + Add Time Slot
                    </button>
                </header>


                {/* ================= CONTENT ================= */}
                <div className="p-8">

                    {/* ================= STATS ================= */}
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">

                        {/* stat card */}
                        <div className="bg-white rounded-3xl border-l-4 border-[#00E5C2] p-6 shadow-sm hover:shadow-md transition-all duration-300">
                            <p className="text-gray-400 uppercase font-semibold tracking-wide mb-2">
                                Total Slots
                            </p>

                            <h2 className="text-5xl font-bold text-[#00BFA5] mb-2">
                                124
                            </h2>

                            <p className="text-gray-400 text-sm">
                                all doctors, all dates
                            </p>
                        </div>


                        {/* stat card */}
                        <div className="bg-white rounded-3xl border-l-4 border-green-500 p-6 shadow-sm hover:shadow-md transition-all duration-300">
                            <p className="text-gray-400 uppercase font-semibold tracking-wide mb-2">
                                Available
                            </p>

                            <h2 className="text-5xl font-bold text-green-500 mb-2">
                                86
                            </h2>

                            <p className="text-gray-400 text-sm">
                                open for booking
                            </p>
                        </div>


                        {/* stat card */}
                        <div className="bg-white rounded-3xl border-l-4 border-pink-500 p-6 shadow-sm hover:shadow-md transition-all duration-300">
                            <p className="text-gray-400 uppercase font-semibold tracking-wide mb-2">
                                Booked
                            </p>

                            <h2 className="text-5xl font-bold text-pink-500 mb-2">
                                38
                            </h2>

                            <p className="text-gray-400 text-sm">
                                cannot be deleted
                            </p>
                        </div>


                        {/* stat card */}
                        <div className="bg-white rounded-3xl border-l-4 border-blue-500 p-6 shadow-sm hover:shadow-md transition-all duration-300">
                            <p className="text-gray-400 uppercase font-semibold tracking-wide mb-2">
                                Today's Slots
                            </p>

                            <h2 className="text-5xl font-bold text-blue-500 mb-2">
                                22
                            </h2>

                            <p className="text-gray-400 text-sm">
                                across all doctors
                            </p>
                        </div>
                    </div>


                    {/* ================= FILTERS ================= */}


                    {/* ================= TABLE ================= */}
                    <div className="bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-sm">

                        {/* table head */}
                        <div className="grid grid-cols-7 gap-4 px-6 py-5 border-b bg-[#F8FAFC] text-gray-500 font-semibold uppercase text-sm tracking-wide">
                            <p>Doctor</p>
                            <p>Date</p>
                            <p>Start Time</p>
                            <p>End Time</p>
                            <p>Duration</p>
                            <p>Status</p>
                            <p className="text-center">Actions</p>
                        </div>


                        {/* rows */}
                        {slots.map((slot) => (
                            <div
                                key={slot.id}
                                className="grid grid-cols-7 gap-4 px-6 py-5 border-b last:border-none items-center hover:bg-gray-50 transition-all duration-300"
                            >

                                {/* doctor */}
                                <div className="flex items-center gap-4">

                                    {/* avatar */}
                                    <div className="w-12 h-12 rounded-full bg-[#EEF2FF] border flex items-center justify-center text-xl">
                                        {slot.avatar}
                                    </div>

                                    {/* name */}
                                    <h3 className="font-bold text-[#081B35] text-lg">
                                        {slot.doctor}
                                    </h3>
                                </div>


                                {/* date */}
                                <p className="text-gray-500 font-medium">
                                    {slot.date}
                                </p>


                                {/* start */}
                                <p className="font-bold text-[#081B35]">
                                    {slot.start}
                                </p>


                                {/* end */}
                                <p className="font-bold text-[#081B35]">
                                    {slot.end}
                                </p>


                                {/* duration */}
                                <p className="text-gray-500">
                                    {slot.duration}
                                </p>


                                {/* status */}
                                <div>
                                    <span
                                        className={`px-4 py-1 rounded-full text-sm font-semibold ${slot.status === "Available"
                                            ? "bg-green-100 text-green-600"
                                            : "bg-pink-100 text-pink-500"
                                            }`}
                                    >
                                        {slot.status}
                                    </span>
                                </div>


                                {/* delete */}
                                <div className="flex justify-center">
                                    <button
                                        disabled={slot.status === "Booked"}
                                        className={`w-11 h-11 rounded-xl border transition-all duration-300 ${slot.status === "Booked"
                                            ? "border-gray-200 bg-gray-100 cursor-not-allowed"
                                            : "border-pink-200 hover:bg-pink-50"
                                            }`}
                                    >
                                        <FontAwesomeIcon
                                            icon={faTrash}
                                            className={`${slot.status === "Booked"
                                                ? "text-gray-300"
                                                : "text-pink-500"
                                                }`}
                                        />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>


                    {/* ================= FOOTER NOTE ================= */}
                    <div className="mt-6 bg-yellow-50 border-l-4 border-yellow-400 rounded-xl px-5 py-4 text-sm text-gray-600">
                        🚫 BR5: Delete button is DISABLED for booked slots · Only available slots can be deleted · POST /slots requires: doctor_id, date, start_time, end_time
                    </div>
                </div>
            </main>
        </section>
    );
}
