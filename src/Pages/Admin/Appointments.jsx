import Sidebar from "../../Components/Sidebar";

export default function Appointments() {

    const appointments = [
        {
            id: 1,
            patient: "Ahmed Hassan",
            doctor: "Dr. Ahmed Hassan",
            specialization: "Cardiology",
            date: "Mar 11",
            time: "11:00 AM",
            status: "Scheduled",
            bookedAt: "Mar 10, 9:42 AM",
            color: "bg-blue-100 text-blue-600",
            statusColor: "bg-blue-100 text-blue-600",
        },
        {
            id: 2,
            patient: "Fatima Mostafa",
            doctor: "Dr. Ahmed Hassan",
            specialization: "Cardiology",
            date: "Mar 11",
            time: "9:30 AM",
            status: "Completed",
            bookedAt: "Mar 9, 2:15 PM",
            color: "bg-blue-100 text-blue-600",
            statusColor: "bg-green-100 text-green-600",
        },
        {
            id: 3,
            patient: "Omar El-Sayed",
            doctor: "Dr. Sara El-Masry",
            specialization: "Dermatology",
            date: "Mar 12",
            time: "2:00 PM",
            status: "Scheduled",
            bookedAt: "Mar 10, 11:08 AM",
            color: "bg-green-100 text-green-600",
            statusColor: "bg-blue-100 text-blue-600",
        },
        {
            id: 4,
            patient: "Nadia Kamel",
            doctor: "Dr. Ahmed Hassan",
            specialization: "Cardiology",
            date: "Mar 11",
            time: "11:00 AM",
            status: "Cancelled",
            bookedAt: "Mar 8, 4:20 PM",
            color: "bg-blue-100 text-blue-600",
            statusColor: "bg-red-100 text-red-500",
        },
        {
            id: 5,
            patient: "Youssef Ali",
            doctor: "Dr. Karim Soliman",
            specialization: "General Practice",
            date: "Mar 11",
            time: "1:00 PM",
            status: "Scheduled",
            bookedAt: "Mar 10, 8:50 AM",
            color: "bg-green-100 text-green-600",
            statusColor: "bg-blue-100 text-blue-600",
        },
        {
            id: 6,
            patient: "Rania Mahmoud",
            doctor: "Dr. Nour Khalil",
            specialization: "Pediatrics",
            date: "Mar 14",
            time: "9:00 AM",
            status: "Scheduled",
            bookedAt: "Mar 10, 3:30 PM",
            color: "bg-cyan-100 text-cyan-600",
            statusColor: "bg-blue-100 text-blue-600",
        },
        {
            id: 7,
            patient: "Hassan Ibrahim",
            doctor: "Dr. Ahmed Hassan",
            specialization: "Cardiology",
            date: "Mar 11",
            time: "10:00 AM",
            status: "Completed",
            bookedAt: "Mar 9, 6:00 PM",
            color: "bg-blue-100 text-blue-600",
            statusColor: "bg-green-100 text-green-600",
        },
    ];

    return (
        <section className="min-h-screen flex bg-LightBg">

            {/* ================= SIDEBAR ================= */}
            <Sidebar role={"Admin"} />

            {/* ================= MAIN CONTENT ================= */}
            <main className="flex-1">

                {/* ================= HEADER ================= */}
                <header className="bg-white border-b border-gray-200 h-20 px-8 flex items-center justify-between">

                    <div>
                        <h1 className="text-3xl font-bold text-DarkNavy">
                            All Appointments
                        </h1>
                    </div>

                    <p className="text-SoftGray text-sm">
                        247 total records
                    </p>

                </header>

                {/* ================= CONTENT ================= */}
                <div className="p-8">

                    {/* ================= FILTERS ================= */}
                    <div className="flex flex-wrap gap-4 mb-8">

                        <select className="InputLight w-52">
                            <option>All Doctors</option>
                            <option>Dr. Ahmed Hassan</option>
                            <option>Dr. Sara El-Masry</option>
                        </select>

                        <select className="InputLight w-40">
                            <option>All Statuses</option>
                            <option>Scheduled</option>
                            <option>Completed</option>
                            <option>Cancelled</option>
                        </select>

                        <input
                            type="date"
                            className="InputLight w-44"
                        />

                        <input
                            type="date"
                            className="InputLight w-44"
                        />

                        <button className="border border-gray-300 px-5 rounded-xl text-SoftGray font-medium hover:border-Cyan transition-all duration-300">
                            Clear
                        </button>

                        <button className="border border-gray-300 px-5 rounded-xl text-DarkNavy font-semibold hover:border-Cyan transition-all duration-300">
                            Export CSV
                        </button>

                    </div>

                    {/* ================= TABLE ================= */}
                    <div className="bg-white border border-gray-200 rounded-3xl overflow-hidden">

                        {/* ================= TABLE HEADER ================= */}
                        <div className="grid grid-cols-6 gap-4 px-6 py-4 border-b border-gray-200 bg-gray-50">

                            <h3 className="text-sm font-bold text-SoftGray uppercase">
                                Patient
                            </h3>

                            <h3 className="text-sm font-bold text-SoftGray uppercase">
                                Doctor
                            </h3>

                            <h3 className="text-sm font-bold text-SoftGray uppercase">
                                Specialization
                            </h3>

                            <h3 className="text-sm font-bold text-SoftGray uppercase">
                                Date & Time
                            </h3>

                            <h3 className="text-sm font-bold text-SoftGray uppercase">
                                Status
                            </h3>

                            <h3 className="text-sm font-bold text-SoftGray uppercase">
                                Booked At
                            </h3>

                        </div>

                        {/* ================= TABLE BODY ================= */}
                        {appointments.map((appointment) => (

                            <div
                                key={appointment.id}
                                className="grid grid-cols-6 gap-4 px-6 py-5 border-b border-gray-100 items-center hover:bg-gray-50 transition-all duration-300"
                            >

                                {/* patient */}
                                <div className="flex items-center gap-3">

                                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-lg">
                                        👤
                                    </div>

                                    <h3 className="font-semibold text-DarkNavy">
                                        {appointment.patient}
                                    </h3>

                                </div>

                                {/* doctor */}
                                <div>
                                    <p className="text-SoftGray font-medium">
                                        {appointment.doctor}
                                    </p>
                                </div>

                                {/* specialization */}
                                <div>

                                    <span
                                        className={`px-3 py-1 rounded-full text-xs font-semibold ${appointment.color}`}
                                    >
                                        {appointment.specialization}
                                    </span>

                                </div>

                                {/* date */}
                                <div>

                                    <p className="text-DarkNavy font-medium">
                                        {appointment.date} · {appointment.time}
                                    </p>

                                </div>

                                {/* status */}
                                <div>

                                    <span
                                        className={`px-3 py-1 rounded-full text-xs font-bold ${appointment.statusColor}`}
                                    >
                                        {appointment.status}
                                    </span>

                                </div>

                                {/* booked at */}
                                <div>

                                    <p className="text-SoftGray text-sm">
                                        {appointment.bookedAt}
                                    </p>

                                </div>

                            </div>
                        ))}

                    </div>

                    {/* ================= FOOTER ================= */}
                    <div className="flex items-center justify-between mt-6">

                        <p className="text-SoftGray text-sm">
                            Showing 7 of 247 appointments
                        </p>

                        {/* pagination */}
                        <div className="flex items-center gap-2">

                            <button className="PaginationBtn">
                                ← Prev
                            </button>

                            <button className="PaginationBtnActive">
                                1
                            </button>

                            <button className="PaginationBtn">
                                2
                            </button>

                            <button className="PaginationBtn">
                                3
                            </button>

                            <button className="PaginationBtn">
                                Next →
                            </button>

                        </div>

                    </div>

                </div>

            </main>

        </section>
    );
}