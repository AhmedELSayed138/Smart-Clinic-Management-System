import Sidebar from "../../Components/Sidebar";

export default function DoctorSchedule() {

    const appointments = [
        {
            id: 1,
            time: "9:00 AM",
            patient: "Omar El-Sayed",
            status: "Completed",
            statusColor: "bg-green-100 text-green-600",
            avatar: "👨"
        },
        {
            id: 2,
            time: "9:30 AM",
            patient: "Fatima Mostafa",
            status: "Completed",
            statusColor: "bg-green-100 text-green-600",
            avatar: "👩"
        },
        {
            id: 3,
            time: "10:00 AM",
            patient: "Hassan Ibrahim",
            status: "Completed",
            statusColor: "bg-green-100 text-green-600",
            avatar: "👤"
        },
        {
            id: 4,
            time: "11:00 AM",
            patient: "Nadia Kamel",
            status: "Cancelled",
            statusColor: "bg-red-100 text-red-500",
            avatar: "👩",
            disabled: true
        },
        {
            id: 5,
            time: "12:00 PM",
            patient: "Ahmed Hassan",
            status: "Scheduled",
            statusColor: "bg-blue-100 text-blue-600",
            avatar: "👨",
            active: true
        },
        {
            id: 6,
            time: "1:00 PM",
            patient: "Youssef Ali",
            status: "Scheduled",
            statusColor: "bg-blue-100 text-blue-600",
            avatar: "👤"
        },
        {
            id: 7,
            time: "2:00 PM",
            patient: "Rania Mahmoud",
            status: "Scheduled",
            statusColor: "bg-blue-100 text-blue-600",
            avatar: "👩"
        },
        {
            id: 8,
            time: "3:00 PM",
            patient: "Tarek Nasser",
            status: "Scheduled",
            statusColor: "bg-blue-100 text-blue-600",
            avatar: "👤"
        },
    ];

    return (
        <section className="min-h-screen flex bg-LightBg">

            {/* ================= SIDEBAR ================= */}
            <Sidebar role={"Doctor"} />

            {/* ================= MAIN CONTENT ================= */}
            <main className="flex-1">

                {/* ================= HEADER ================= */}
                <header className="bg-white border-b border-gray-200 h-20 px-8 flex items-center justify-between">

                    <div>
                        <h1 className="text-3xl font-bold text-DarkNavy">
                            My Schedule
                        </h1>
                    </div>

                    {/* date controls */}
                    <div className="flex items-center gap-4">

                        <button className="w-10 h-10 rounded-xl border border-gray-300 bg-white hover:border-Cyan transition-all duration-300">
                            ←
                        </button>

                        <div className="flex items-center gap-4">

                            <h3 className="text-2xl font-bold text-DarkNavy">
                                Tuesday, March 11, 2026
                            </h3>

                            <span className="px-4 py-1 rounded-full bg-Cyan/10 text-Cyan font-semibold text-sm">
                                Today
                            </span>

                        </div>

                        <button className="w-10 h-10 rounded-xl border border-gray-300 bg-white hover:border-Cyan transition-all duration-300">
                            →
                        </button>

                    </div>

                </header>

                {/* ================= CONTENT ================= */}
                <div className="p-8">

                    {/* ================= STATS ================= */}
                    <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6 mb-10">

                        {/* total */}
                        <div className="bg-white rounded-3xl border border-gray-200 p-6 border-l-4 border-l-blue-500">

                            <h3 className="text-sm uppercase tracking-wider text-SoftGray font-bold mb-4">
                                Today's Total
                            </h3>

                            <h2 className="text-5xl font-bold text-blue-500 mb-2">
                                8
                            </h2>

                            <p className="text-SoftGray">
                                appointments
                            </p>

                        </div>

                        {/* completed */}
                        <div className="bg-white rounded-3xl border border-gray-200 p-6 border-l-4 border-l-green-500">

                            <h3 className="text-sm uppercase tracking-wider text-SoftGray font-bold mb-4">
                                Completed
                            </h3>

                            <h2 className="text-5xl font-bold text-green-500 mb-2">
                                3
                            </h2>

                            <p className="text-SoftGray">
                                marked done
                            </p>

                        </div>

                        {/* cancelled */}
                        <div className="bg-white rounded-3xl border border-gray-200 p-6 border-l-4 border-l-red-500">

                            <h3 className="text-sm uppercase tracking-wider text-SoftGray font-bold mb-4">
                                Cancelled
                            </h3>

                            <h2 className="text-5xl font-bold text-red-500 mb-2">
                                1
                            </h2>

                            <p className="text-SoftGray">
                                by patient
                            </p>

                        </div>

                        {/* pending */}
                        <div className="bg-white rounded-3xl border border-gray-200 p-6 border-l-4 border-l-orange-500">

                            <h3 className="text-sm uppercase tracking-wider text-SoftGray font-bold mb-4">
                                Pending
                            </h3>

                            <h2 className="text-5xl font-bold text-orange-500 mb-2">
                                4
                            </h2>

                            <p className="text-SoftGray">
                                upcoming
                            </p>

                        </div>

                    </div>

                    {/* ================= TITLE ================= */}
                    <h2 className="text-3xl font-bold text-DarkNavy mb-6">
                        Appointment Schedule — Sorted by Time
                    </h2>

                    {/* ================= TABLE ================= */}
                    <div className="bg-white border border-gray-200 rounded-3xl overflow-hidden">

                        {/* header */}
                        <div className="grid grid-cols-4 gap-4 px-6 py-5 border-b border-gray-200 bg-gray-50">

                            <h3 className="text-sm uppercase font-bold tracking-wider text-SoftGray">
                                Time
                            </h3>

                            <h3 className="text-sm uppercase font-bold tracking-wider text-SoftGray">
                                Patient
                            </h3>

                            <h3 className="text-sm uppercase font-bold tracking-wider text-SoftGray">
                                Status
                            </h3>

                            <h3 className="text-sm uppercase font-bold tracking-wider text-SoftGray text-right">
                                Actions
                            </h3>

                        </div>

                        {/* rows */}
                        {appointments.map((appointment) => (

                            <div
                                key={appointment.id}
                                className={`grid grid-cols-4 gap-4 px-6 py-6 border-b border-gray-100 items-center hover:bg-gray-50 transition-all duration-300
                                
                                ${appointment.active ? "bg-Cyan/5" : ""}
                                ${appointment.disabled ? "opacity-50" : ""}
                                
                                `}
                            >

                                {/* time */}
                                <div>

                                    <h3 className={`text-2xl font-bold
                                    
                                    ${appointment.active
                                            ? "text-Cyan"
                                            : "text-DarkNavy"}
                                    
                                    `}>
                                        {appointment.time}
                                    </h3>

                                </div>

                                {/* patient */}
                                <div className="flex items-center gap-4">

                                    <div className="w-12 h-12 rounded-full border border-gray-200 bg-gray-50 flex items-center justify-center text-xl">
                                        {appointment.avatar}
                                    </div>

                                    <h3 className="text-xl font-semibold text-DarkNavy">
                                        {appointment.patient}
                                    </h3>

                                </div>

                                {/* status */}
                                <div>

                                    <span className={`px-4 py-2 rounded-full text-sm font-bold ${appointment.statusColor}`}>
                                        {appointment.status}
                                    </span>

                                </div>

                                {/* actions */}
                                <div className="flex justify-end gap-3">

                                    {appointment.status === "Scheduled" ? (
                                        <>
                                            <button className="px-5 py-2 rounded-xl bg-green-100 text-green-600 font-semibold hover:bg-green-200 transition-all duration-300">
                                                ✓ Complete
                                            </button>

                                            <button className="px-5 py-2 rounded-xl bg-red-100 text-red-500 font-semibold hover:bg-red-200 transition-all duration-300">
                                                ✕ Cancel
                                            </button>
                                        </>
                                    ) : (
                                        <p className="text-SoftGray text-2xl">
                                            —
                                        </p>
                                    )}

                                </div>

                            </div>

                        ))}

                    </div>

                    {/* ================= WARNING BOX ================= */}
                    <div className="mt-6 bg-yellow-50 border-l-4 border-yellow-400 rounded-r-xl p-4">

                        <p className="text-yellow-700 font-medium">
                            ⚠ Doctors can only COMPLETE or CANCEL — they cannot edit patient info or create slots (BR4)
                        </p>

                    </div>

                </div>

            </main>

        </section>
    );
}