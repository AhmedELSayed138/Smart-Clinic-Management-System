import Sidebar from "../../Components/Sidebar";
import DR1 from "../../assets/DR1.jpg";

export default function DoctorProfile() {

    const doctor = {
        name: "Dr. Ahmed Hassan",
        specialization: "Cardiology",
        email: "ahmed.hassan@smartclinic.com",
        phone: "+20 101 234 5678",
        experience: "12 Years",
        patients: 1240,
        appointments: 328,
        rating: 4.9,
        bio: "Experienced cardiologist specializing in heart disease prevention, diagnosis, and treatment with more than 12 years of clinical experience.",
        location: "Cairo, Egypt",
    };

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
                            Doctor Profile
                        </h1>

                        <p className="text-SoftGray mt-1">
                            Manage your personal information and account settings
                        </p>
                    </div>

                    <button className="CyanBtn">
                        Edit Profile
                    </button>

                </header>

                {/* ================= CONTENT ================= */}
                <div className="p-8">

                    {/* ================= PROFILE CARD ================= */}
                    <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden mb-8">

                        {/* top banner */}
                        <div className="h-40 bg-gradient-to-r from-Cyan to-[#00BFA5] relative">

                            {/* profile image */}
                            <div className="absolute -bottom-16 left-10">

                                <img
                                    src={DR1}
                                    alt="doctor"
                                    className="w-36 h-36 rounded-full border-4 border-white object-cover shadow-lg"
                                />

                            </div>

                        </div>

                        {/* profile info */}
                        <div className="pt-24 pb-8 px-10">

                            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

                                <div>

                                    <h2 className="text-4xl font-bold text-DarkNavy mb-3">
                                        {doctor.name}
                                    </h2>

                                    <span className="px-4 py-2 rounded-full bg-blue-100 text-blue-600 font-semibold">
                                        {doctor.specialization}
                                    </span>

                                    <p className="text-SoftGray mt-5 max-w-3xl leading-8">
                                        {doctor.bio}
                                    </p>

                                </div>

                                {/* stats */}
                                <div className="grid grid-cols-2 gap-4 min-w-[320px]">

                                    <div className="bg-LightBg rounded-2xl p-5 text-center">
                                        <h3 className="text-4xl font-bold text-Cyan mb-2">
                                            {doctor.rating}
                                        </h3>

                                        <p className="text-SoftGray">
                                            Rating
                                        </p>
                                    </div>

                                    <div className="bg-LightBg rounded-2xl p-5 text-center">
                                        <h3 className="text-4xl font-bold text-green-500 mb-2">
                                            {doctor.patients}
                                        </h3>

                                        <p className="text-SoftGray">
                                            Patients
                                        </p>
                                    </div>

                                    <div className="bg-LightBg rounded-2xl p-5 text-center">
                                        <h3 className="text-4xl font-bold text-orange-500 mb-2">
                                            {doctor.appointments}
                                        </h3>

                                        <p className="text-SoftGray">
                                            Appointments
                                        </p>
                                    </div>

                                    <div className="bg-LightBg rounded-2xl p-5 text-center">
                                        <h3 className="text-4xl font-bold text-blue-500 mb-2">
                                            {doctor.experience}
                                        </h3>

                                        <p className="text-SoftGray">
                                            Experience
                                        </p>
                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                    {/* ================= DETAILS GRID ================= */}
                    <div className="grid lg:grid-cols-2 gap-8">

                        {/* ================= PERSONAL INFO ================= */}
                        <div className="bg-white rounded-3xl border border-gray-200 p-8 shadow-sm">

                            <h2 className="text-2xl font-bold text-DarkNavy mb-8">
                                Personal Information
                            </h2>

                            <div className="space-y-6">

                                <div>
                                    <p className="text-sm text-SoftGray mb-2">
                                        Full Name
                                    </p>

                                    <h3 className="text-xl font-semibold text-DarkNavy">
                                        {doctor.name}
                                    </h3>
                                </div>

                                <div>
                                    <p className="text-sm text-SoftGray mb-2">
                                        Email Address
                                    </p>

                                    <h3 className="text-xl font-semibold text-DarkNavy">
                                        {doctor.email}
                                    </h3>
                                </div>

                                <div>
                                    <p className="text-sm text-SoftGray mb-2">
                                        Phone Number
                                    </p>

                                    <h3 className="text-xl font-semibold text-DarkNavy">
                                        {doctor.phone}
                                    </h3>
                                </div>

                                <div>
                                    <p className="text-sm text-SoftGray mb-2">
                                        Location
                                    </p>

                                    <h3 className="text-xl font-semibold text-DarkNavy">
                                        {doctor.location}
                                    </h3>
                                </div>

                            </div>

                        </div>

                        {/* ================= ACCOUNT SETTINGS ================= */}
                        <div className="bg-white rounded-3xl border border-gray-200 p-8 shadow-sm">

                            <h2 className="text-2xl font-bold text-DarkNavy mb-8">
                                Account Settings
                            </h2>

                            <div className="space-y-5">

                                <button className="w-full flex items-center justify-between bg-LightBg hover:bg-gray-100 transition-all duration-300 rounded-2xl p-5">

                                    <div className="text-left">
                                        <h3 className="text-lg font-semibold text-DarkNavy">
                                            Change Password
                                        </h3>

                                        <p className="text-SoftGray text-sm">
                                            Update your account password
                                        </p>
                                    </div>

                                    <span className="text-Cyan text-2xl">
                                        →
                                    </span>

                                </button>

                                <button className="w-full flex items-center justify-between bg-LightBg hover:bg-gray-100 transition-all duration-300 rounded-2xl p-5">

                                    <div className="text-left">
                                        <h3 className="text-lg font-semibold text-DarkNavy">
                                            Notification Settings
                                        </h3>

                                        <p className="text-SoftGray text-sm">
                                            Manage appointment notifications
                                        </p>
                                    </div>

                                    <span className="text-Cyan text-2xl">
                                        →
                                    </span>

                                </button>

                                <button className="w-full flex items-center justify-between bg-red-50 hover:bg-red-100 transition-all duration-300 rounded-2xl p-5">

                                    <div className="text-left">
                                        <h3 className="text-lg font-semibold text-red-500">
                                            Logout
                                        </h3>

                                        <p className="text-red-400 text-sm">
                                            Sign out from your account
                                        </p>
                                    </div>

                                    <span className="text-red-500 text-2xl">
                                        →
                                    </span>

                                </button>

                            </div>

                        </div>

                    </div>

                </div>

            </main>

        </section>
    );
}