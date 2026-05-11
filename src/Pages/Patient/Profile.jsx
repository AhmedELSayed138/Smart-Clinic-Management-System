import React from 'react'
import Sidebar from '../../Components/Sidebar'

export default function Profile() {
    return (<>

        <section className="min-h-screen bg-LightBg flex">

            {/* ================= SIDEBAR PLACEHOLDER ================= */}
            <Sidebar role={"Patient"}></Sidebar>


            {/* ================= MAIN CONTENT ================= */}
            <main className="flex-1 p-6 lg:p-10">

                {/* ================= TOP HEADER ================= */}
                <header className="bg-white rounded-3xl border border-gray-200 shadow-sm p-6 flex flex-col lg:flex-row items-center justify-between gap-6 mb-8">

                    {/* left */}
                    <div className="flex items-center gap-5">

                        {/* profile image */}
                        <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-Cyan shadow-md">
                            <img
                                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400"
                                alt="patient"
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* patient info */}
                        <div>
                            <h2 className="text-4xl font-bold text-DarkNavy mb-2">
                                Ahmed Gomaa
                            </h2>

                            <p className="text-SoftGray text-lg mb-3">
                                Patient ID: #PT-2045
                            </p>

                            <div className="flex flex-wrap gap-3">
                                <span className="bg-Cyan/10 text-Cyan px-4 py-2 rounded-full font-semibold text-sm">
                                    Kidney Transplant Patient
                                </span>

                                <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full font-semibold text-sm">
                                    Active Insurance
                                </span>
                            </div>
                        </div>
                    </div>


                    {/* right actions */}
                    <div className="flex gap-4">
                        <button className="bg-white border border-gray-300 hover:border-Cyan hover:text-Cyan transition-all duration-300 px-6 py-3 rounded-2xl font-semibold text-DarkNavy">
                            Edit Profile
                        </button>

                        <button className="bg-Cyan hover:bg-CyanDark transition-all duration-300 px-6 py-3 rounded-2xl font-semibold text-DarkNavy shadow-md">
                            Book Appointment
                        </button>
                    </div>
                </header>


                {/* ================= STATS ================= */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">

                    {/* card */}
                    <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300">
                        <p className="text-SoftGray mb-3">Upcoming Appointments</p>
                        <h3 className="text-5xl font-bold text-DarkNavy">3</h3>
                    </div>


                    <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300">
                        <p className="text-SoftGray mb-3">Completed Visits</p>
                        <h3 className="text-5xl font-bold text-DarkNavy">18</h3>
                    </div>


                    <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300">
                        <p className="text-SoftGray mb-3">Medical Reports</p>
                        <h3 className="text-5xl font-bold text-DarkNavy">12</h3>
                    </div>


                    <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300">
                        <p className="text-SoftGray mb-3">Current Medications</p>
                        <h3 className="text-5xl font-bold text-DarkNavy">4</h3>
                    </div>
                </div>


                {/* ================= MAIN GRID ================= */}
                <div className="grid xl:grid-cols-3 gap-8">

                    {/* ================= LEFT SIDE ================= */}
                    <div className="xl:col-span-2 flex flex-col gap-8">

                        {/* ABOUT */}
                        <div className="bg-white rounded-3xl border border-gray-200 p-8 shadow-sm">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-3xl font-bold text-DarkNavy">
                                    About Patient
                                </h3>

                                <button className="text-Cyan font-semibold hover:underline">
                                    Edit
                                </button>
                            </div>

                            <div className="grid md:grid-cols-2 gap-6 text-lg">

                                <div>
                                    <p className="text-SoftGray mb-2">Full Name</p>
                                    <h4 className="font-semibold text-DarkNavy">
                                        Ahmed Gomaa
                                    </h4>
                                </div>

                                <div>
                                    <p className="text-SoftGray mb-2">Age</p>
                                    <h4 className="font-semibold text-DarkNavy">
                                        22 Years
                                    </h4>
                                </div>

                                <div>
                                    <p className="text-SoftGray mb-2">Blood Type</p>
                                    <h4 className="font-semibold text-DarkNavy">
                                        O+
                                    </h4>
                                </div>

                                <div>
                                    <p className="text-SoftGray mb-2">Phone Number</p>
                                    <h4 className="font-semibold text-DarkNavy">
                                        +20 100 000 0000
                                    </h4>
                                </div>

                                <div>
                                    <p className="text-SoftGray mb-2">Email Address</p>
                                    <h4 className="font-semibold text-DarkNavy break-all">
                                        ahmed@example.com
                                    </h4>
                                </div>

                                <div>
                                    <p className="text-SoftGray mb-2">Address</p>
                                    <h4 className="font-semibold text-DarkNavy">
                                        Cairo, Egypt
                                    </h4>
                                </div>
                            </div>
                        </div>


                        {/* MEDICAL HISTORY */}
                        <div className="bg-white rounded-3xl border border-gray-200 p-8 shadow-sm">

                            <div className="flex items-center justify-between mb-8">
                                <h3 className="text-3xl font-bold text-DarkNavy">
                                    Medical History
                                </h3>

                                <button className="bg-Cyan hover:bg-CyanDark transition-all duration-300 px-5 py-3 rounded-2xl font-semibold text-DarkNavy">
                                    Add Record
                                </button>
                            </div>


                            <div className="flex flex-col gap-6">

                                {/* item */}
                                <div className="border border-gray-200 rounded-2xl p-5 hover:border-Cyan transition-all duration-300">
                                    <div className="flex items-center justify-between mb-3">
                                        <h4 className="text-xl font-bold text-DarkNavy">
                                            Kidney Transplant Follow-up
                                        </h4>

                                        <span className="bg-Cyan/10 text-Cyan px-3 py-1 rounded-full text-sm font-semibold">
                                            March 2026
                                        </span>
                                    </div>

                                    <p className="text-SoftGray leading-8">
                                        Regular follow-up appointment with stable condition and normal test results.
                                    </p>
                                </div>


                                <div className="border border-gray-200 rounded-2xl p-5 hover:border-Cyan transition-all duration-300">
                                    <div className="flex items-center justify-between mb-3">
                                        <h4 className="text-xl font-bold text-DarkNavy">
                                            Annual Checkup
                                        </h4>

                                        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                                            January 2026
                                        </span>
                                    </div>

                                    <p className="text-SoftGray leading-8">
                                        Full body checkup completed successfully with healthy indicators.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>


                    {/* ================= RIGHT SIDE ================= */}
                    <div className="flex flex-col gap-8">

                        {/* NEXT APPOINTMENT */}
                        <div className="bg-white rounded-3xl border border-gray-200 p-8 shadow-sm">

                            <h3 className="text-3xl font-bold text-DarkNavy mb-6">
                                Next Appointment
                            </h3>

                            <div className="bg-Cyan/10 rounded-3xl p-6 border border-Cyan/20">

                                <p className="text-sm text-Cyan font-semibold mb-3">
                                    Tomorrow · 10:30 AM
                                </p>

                                <h4 className="text-2xl font-bold text-DarkNavy mb-2">
                                    Dr. Sara El-Masry
                                </h4>

                                <p className="text-SoftGray mb-6">
                                    Dermatology Consultation
                                </p>

                                <button className="w-full bg-Cyan hover:bg-CyanDark transition-all duration-300 py-3 rounded-2xl font-semibold text-DarkNavy">
                                    View Appointment
                                </button>
                            </div>
                        </div>


                        {/* MEDICATIONS */}
                        <div className="bg-white rounded-3xl border border-gray-200 p-8 shadow-sm">

                            <h3 className="text-3xl font-bold text-DarkNavy mb-6">
                                Medications
                            </h3>

                            <div className="flex flex-col gap-4">

                                <div className="flex items-center justify-between border border-gray-200 rounded-2xl p-4">
                                    <div>
                                        <h4 className="font-bold text-DarkNavy">
                                            Cellcept
                                        </h4>
                                        <p className="text-SoftGray text-sm">
                                            750 mg · Twice Daily
                                        </p>
                                    </div>

                                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                                        Active
                                    </span>
                                </div>


                                <div className="flex items-center justify-between border border-gray-200 rounded-2xl p-4">
                                    <div>
                                        <h4 className="font-bold text-DarkNavy">
                                            Advagraf
                                        </h4>
                                        <p className="text-SoftGray text-sm">
                                            3 mg · Daily
                                        </p>
                                    </div>

                                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                                        Active
                                    </span>
                                </div>


                                <div className="flex items-center justify-between border border-gray-200 rounded-2xl p-4">
                                    <div>
                                        <h4 className="font-bold text-DarkNavy">
                                            Solupred
                                        </h4>
                                        <p className="text-SoftGray text-sm">
                                            5 mg · Daily
                                        </p>
                                    </div>

                                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                                        Active
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </section>



    </>)
}
