
import {
    faCalendarDays,
    faTrash,
    faPen,
    faMagnifyingGlass,
    faUserDoctor,
} from "@fortawesome/free-solid-svg-icons";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Sidebar from "../../Components/Sidebar";

export default function ManageDoctors() {
    const doctors = [
        {
            id: 1,
            name: "Dr. Ahmed Hassan",
            email: "a.hassan@clinic.eg",
            specialization: "Cardiology",
            slots: 8,
            status: "Active",
            avatar: "👨‍⚕️",
            color: "bg-blue-100 text-blue-600",
        },
        {
            id: 2,
            name: "Dr. Sara El-Masry",
            email: "s.masry@clinic.eg",
            specialization: "Dermatology",
            slots: 5,
            status: "Active",
            avatar: "👩‍⚕️",
            color: "bg-emerald-100 text-emerald-600",
        },
        {
            id: 3,
            name: "Dr. Mohamed Farouk",
            email: "m.farouk@clinic.eg",
            specialization: "Neurology",
            slots: 3,
            status: "Active",
            avatar: "👨‍⚕️",
            color: "bg-orange-100 text-orange-600",
        },
        {
            id: 4,
            name: "Dr. Nour Khalil",
            email: "n.khalil@clinic.eg",
            specialization: "Pediatrics",
            slots: 6,
            status: "Active",
            avatar: "👩‍⚕️",
            color: "bg-cyan-100 text-cyan-600",
        },
        {
            id: 5,
            name: "Dr. Karim Soliman",
            email: "k.soliman@clinic.eg",
            specialization: "General Practice",
            slots: 10,
            status: "Active",
            avatar: "👨‍⚕️",
            color: "bg-lime-100 text-lime-700",
        },
        {
            id: 6,
            name: "Dr. Layla Ibrahim",
            email: "l.ibrahim@clinic.eg",
            specialization: "Orthopedics",
            slots: 0,
            status: "Inactive",
            avatar: "👩‍⚕️",
            color: "bg-pink-100 text-pink-600",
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

                    {/* left */}
                    <div>
                        <h1 className="text-4xl font-bold text-[#081B35]">
                            Manage Doctors
                        </h1>
                    </div>

                    {/* right */}
                    <div className="flex items-center gap-4">

                        {/* search */}
                        <div className="relative w-80">
                            <input
                                type="text"
                                placeholder="Search doctors..."
                                className="w-full rounded-2xl border border-gray-300 bg-white py-3 pl-12 pr-4 outline-none focus:border-[#00E5C2]"
                            />

                            <FontAwesomeIcon
                                icon={faMagnifyingGlass}
                                className="absolute left-4 top-4 text-gray-400"
                            />
                        </div>

                        {/* add button */}
                        <button className="bg-[#00E5C2] hover:bg-[#00C9AA] transition-all duration-300 px-6 py-3 rounded-2xl font-semibold text-[#081B35] shadow-md">
                            + Add New Doctor
                        </button>
                    </div>
                </header>


                {/* ================= PAGE CONTENT ================= */}
                <div className="p-8">

                    {/* ================= STATS ================= */}
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">

                        {/* stat card */}
                        <div className="bg-white rounded-3xl border-l-4 border-[#00E5C2] p-6 shadow-sm hover:shadow-md transition-all duration-300">
                            <p className="text-gray-400 uppercase font-semibold mb-2 tracking-wide">
                                Total Doctors
                            </p>

                            <h2 className="text-5xl font-bold text-[#00BFA5]">
                                12
                            </h2>
                        </div>


                        {/* stat card */}
                        <div className="bg-white rounded-3xl border-l-4 border-green-500 p-6 shadow-sm hover:shadow-md transition-all duration-300">
                            <p className="text-gray-400 uppercase font-semibold mb-2 tracking-wide">
                                Active
                            </p>

                            <h2 className="text-5xl font-bold text-green-500">
                                11
                            </h2>
                        </div>


                        {/* stat card */}
                        <div className="bg-white rounded-3xl border-l-4 border-pink-500 p-6 shadow-sm hover:shadow-md transition-all duration-300">
                            <p className="text-gray-400 uppercase font-semibold mb-2 tracking-wide">
                                Inactive
                            </p>

                            <h2 className="text-5xl font-bold text-pink-500">
                                1
                            </h2>
                        </div>


                        {/* stat card */}
                        <div className="bg-white rounded-3xl border-l-4 border-blue-500 p-6 shadow-sm hover:shadow-md transition-all duration-300">
                            <p className="text-gray-400 uppercase font-semibold mb-2 tracking-wide">
                                Slots Today
                            </p>

                            <h2 className="text-5xl font-bold text-blue-500">
                                86
                            </h2>
                        </div>
                    </div>


                    {/* ================= TABLE ================= */}
                    <div className="bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-sm">

                        {/* table header */}
                        <div className="grid grid-cols-6 gap-4 px-6 py-5 border-b bg-[#F8FAFC] text-gray-500 font-semibold uppercase text-sm tracking-wide">
                            <p>Doctor</p>
                            <p>Specialization</p>
                            <p>Email</p>
                            <p>Slots Today</p>
                            <p>Status</p>
                            <p className="text-center">Actions</p>
                        </div>


                        {/* rows */}
                        {doctors.map((doctor) => (
                            <div
                                key={doctor.id}
                                className="grid grid-cols-6 gap-4 px-6 py-5 border-b last:border-none items-center hover:bg-gray-50 transition-all duration-300"
                            >

                                {/* doctor info */}
                                <div className="flex items-center gap-4">

                                    {/* avatar */}
                                    <div className="w-14 h-14 rounded-full bg-[#EEF2FF] border flex items-center justify-center text-2xl">
                                        {doctor.avatar}
                                    </div>

                                    {/* name */}
                                    <div>
                                        <h3 className="font-bold text-[#081B35] text-lg">
                                            {doctor.name}
                                        </h3>

                                        <p className="text-gray-400 text-sm">
                                            {doctor.email}
                                        </p>
                                    </div>
                                </div>


                                {/* specialization */}
                                <div>
                                    <span
                                        className={`px-3 py-1 rounded-full text-sm font-semibold ${doctor.color}`}
                                    >
                                        {doctor.specialization}
                                    </span>
                                </div>


                                {/* email */}
                                <p className="text-gray-500 text-sm">
                                    {doctor.email}
                                </p>


                                {/* slots */}
                                <p className="font-bold text-[#081B35] text-lg">
                                    {doctor.slots}
                                </p>


                                {/* status */}
                                <div>
                                    <span
                                        className={`px-4 py-1 rounded-full text-sm font-semibold ${doctor.status === "Active"
                                            ? "bg-green-100 text-green-600"
                                            : "bg-gray-100 text-gray-400"
                                            }`}
                                    >
                                        {doctor.status}
                                    </span>
                                </div>


                                {/* actions */}
                                <div className="flex justify-center gap-3">

                                    {/* edit */}
                                    <button className="w-11 h-11 rounded-xl border border-gray-300 hover:border-[#00E5C2] hover:bg-[#00E5C2]/10 transition-all duration-300">
                                        <FontAwesomeIcon
                                            icon={faPen}
                                            className="text-yellow-500"
                                        />
                                    </button>


                                    {/* delete */}
                                    <button className="w-11 h-11 rounded-xl border border-pink-200 hover:bg-pink-50 transition-all duration-300">
                                        <FontAwesomeIcon
                                            icon={faTrash}
                                            className="text-pink-500"
                                        />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>


                    {/* ================= FOOTER NOTE ================= */}
                    <div className="mt-6 bg-yellow-50 border-l-4 border-yellow-400 rounded-xl px-5 py-4 text-sm text-gray-600">
                        📝 “Add Doctor” & “Edit Doctor” open a modal form · Delete shows confirmation dialog · Endpoint: DELETE /doctors/:id
                    </div>
                </div>
            </main>
        </section>
    );
}

