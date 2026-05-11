

import Sidebar from "../../Components/Sidebar";

export default function MyAppointments() {

    const appointments = [
        {
            id: 1,
            doctor: "Dr. Ahmed Hassan",
            specialization: "Cardiologist",
            date: "Tue, Mar 11",
            time: "11:00 AM",
            location: "Cairo",
            status: "Scheduled",
            color: "border-l-4 border-blue-500",
            badge: "bg-blue-100 text-blue-500",
            button: "Cancel",
            buttonStyle: "border border-red-300 text-red-400 hover:bg-red-50"
        },
        {
            id: 2,
            doctor: "Dr. Sara El-Masry",
            specialization: "Dermatologist",
            date: "Wed, Mar 12",
            time: "2:00 PM",
            location: "Cairo",
            status: "Scheduled",
            color: "border-l-4 border-blue-500",
            badge: "bg-blue-100 text-blue-500",
            button: "Cancel",
            buttonStyle: "border border-red-300 text-red-400 hover:bg-red-50"
        },
        {
            id: 3,
            doctor: "Dr. Nour Khalil",
            specialization: "Pediatrician",
            date: "Fri, Mar 14",
            time: "9:00 AM",
            location: "Cairo",
            status: "Scheduled",
            color: "border-l-4 border-blue-500",
            badge: "bg-blue-100 text-blue-500",
            button: "Cancel",
            buttonStyle: "border border-red-300 text-red-400 hover:bg-red-50"
        },
        {
            id: 4,
            doctor: "Dr. Karim Soliman",
            specialization: "General Practice",
            date: "Mon, Mar 3",
            time: "10:00 AM",
            location: "Cairo",
            status: "Completed",
            color: "border-l-4 border-green-400",
            badge: "bg-green-100 text-green-500",
            button: "Rebook",
            buttonStyle: "border border-gray-300 text-gray-400 hover:bg-gray-50"
        },
        {
            id: 5,
            doctor: "Dr. Ahmed Hassan",
            specialization: "Cardiologist",
            date: "Wed, Feb 26",
            time: "11:00 AM",
            location: "Cairo",
            status: "Completed",
            color: "border-l-4 border-green-400",
            badge: "bg-green-100 text-green-500",
            button: "Rebook",
            buttonStyle: "border border-gray-300 text-gray-400 hover:bg-gray-50"
        },
        {
            id: 6,
            doctor: "Dr. Mohamed Farouk",
            specialization: "Neurologist",
            date: "Mon, Feb 24",
            time: "3:00 PM",
            location: "Cairo",
            status: "Cancelled",
            color: "border-l-4 border-pink-400",
            badge: "bg-pink-100 text-pink-400",
            button: "Rebook",
            buttonStyle: "border border-gray-300 text-gray-400 hover:bg-gray-50"
        },
    ];

    const tabs = [
        { name: "All", count: 6, active: true },
        { name: "Scheduled", count: 3 },
        { name: "Completed", count: 2 },
        { name: "Cancelled", count: 1 },
    ];


    return (
        <section className="min-h-screen flex bg-[#F5F7FB]">

            <Sidebar role={"Patient"} />


            {/* ================= MAIN CONTENT ================= */}
            <main className="flex-1 ">

                {/* ================= TOP HEADER ================= */}
                <header className="h-20 bg-white border-b border-gray-200 px-8 flex items-center justify-between">

                    <h1 className="text-3xl font-bold text-[#081B35]">
                        My Appointments
                    </h1>

                    <button className="bg-[#00E5C2] hover:bg-[#00C9AA] transition-all duration-300 px-6 py-3 rounded-xl text-[#081B35] font-bold shadow-sm">
                        + Book New
                    </button>
                </header>


                {/* ================= PAGE CONTENT ================= */}
                <div className="p-8">

                    {/* ================= FILTER TABS ================= */}
                    <div className="flex gap-10 border-b border-gray-200 mb-8 overflow-x-auto pb-2">

                        {tabs.map((tab, index) => (
                            <button
                                key={index}
                                className={`pb-4 font-semibold whitespace-nowrap transition-all duration-300 flex items-center gap-2
                                ${tab.active
                                        ? "text-[#00BFA5] border-b-2 border-[#00E5C2]"
                                        : "text-gray-400 hover:text-[#00BFA5]"
                                    }`}
                            >
                                {tab.name}

                                <span className={`text-xs px-2 py-0.5 rounded-full
                                ${tab.active
                                        ? "bg-[#00E5C2]/20 text-[#00BFA5]"
                                        : "bg-gray-100 text-gray-500"
                                    }`}>
                                    {tab.count}
                                </span>
                            </button>
                        ))}
                    </div>


                    {/* ================= APPOINTMENTS LIST ================= */}
                    <div className="space-y-5">

                        {appointments.map((appointment) => (

                            <div
                                key={appointment.id}
                                className={`bg-white rounded-3xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-all duration-300 ${appointment.color}`}
                            >

                                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">

                                    {/* ================= LEFT SIDE ================= */}
                                    <div className="flex gap-5 items-start">

                                        {/* avatar */}
                                        <div className="w-16 h-16 rounded-full bg-[#EEF2FF] flex items-center justify-center text-3xl border border-gray-200">
                                            👨‍⚕️
                                        </div>


                                        {/* doctor info */}
                                        <div>

                                            <h2 className="text-2xl font-bold text-[#081B35] mb-1">
                                                {appointment.doctor}
                                            </h2>

                                            <p className="text-gray-400 mb-3 font-medium">
                                                {appointment.specialization}
                                            </p>


                                            {/* date + time + location */}
                                            <div className="flex flex-wrap gap-5 text-gray-400 text-sm font-medium">

                                                <span>
                                                    📅 {appointment.date}
                                                </span>

                                                <span>
                                                    🕒 {appointment.time}
                                                </span>

                                                <span>
                                                    📍 {appointment.location}
                                                </span>
                                            </div>
                                        </div>
                                    </div>


                                    {/* ================= RIGHT SIDE ================= */}
                                    <div className="flex items-center gap-5">

                                        {/* status */}
                                        <span className={`px-4 py-2 rounded-full text-sm font-bold uppercase ${appointment.badge}`}>
                                            {appointment.status}
                                        </span>


                                        {/* action button */}
                                        <button className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all duration-300 ${appointment.buttonStyle}`}>
                                            {appointment.button}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </main>
        </section>
    );
}
