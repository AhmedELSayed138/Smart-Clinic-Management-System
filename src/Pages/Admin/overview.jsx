
import Sidebar from "../../Components/Sidebar";

export default function AdminOverview() {

    const stats = [
        {
            title: "Total Doctors",
            value: 12,
            description: "+ 2 added this month",
            border: "border-l-4 border-[#00E5C2]",
            valueColor: "text-[#00BFA5]",
        },
        {
            title: "Today's Appointments",
            value: 34,
            description: "+ 12% vs yesterday",
            border: "border-l-4 border-blue-500",
            valueColor: "text-blue-500",
        },
        {
            title: "Available Slots",
            value: 86,
            description: "Across all doctors",
            border: "border-l-4 border-orange-400",
            valueColor: "text-orange-400",
        },
        {
            title: "Completed This Week",
            value: 147,
            description: "+ 8% vs last week",
            border: "border-l-4 border-green-500",
            valueColor: "text-green-500",
        },
    ];


    const activities = [
        {
            color: "bg-green-500",
            text: "New booking — Ahmed Hassan with Dr. Hassan",
            time: "2m ago",
        },
        {
            color: "bg-blue-500",
            text: "Slot created — Dr. Sara 3:00 PM, Mar 12",
            time: "15m ago",
        },
        {
            color: "bg-green-500",
            text: "Appointment completed — Patient #247",
            time: "28m ago",
        },
        {
            color: "bg-pink-500",
            text: "Booking cancelled — Nadia Kamel",
            time: "1h ago",
        },
        {
            color: "bg-orange-400",
            text: "Doctor added — Dr. Layla Ibrahim (Orthopedics)",
            time: "2h ago",
        },
    ];


    const chartData = [40, 55, 35, 70, 45, 60, 80];


    return (
        <section className="min-h-screen flex bg-[#F5F7FB]">

            {/* ================= SIDEBAR ================= */}
            <Sidebar role={"Admin"} />


            {/* ================= MAIN CONTENT ================= */}
            <main className="flex-1 ">

                {/* ================= TOP HEADER ================= */}
                <header className="h-24 bg-white border-b border-gray-200 px-8 flex items-center justify-between">

                    {/* left */}
                    <div>
                        <h1 className="text-4xl font-bold text-[#081B35] mb-2">
                            Admin Overview
                        </h1>

                        <p className="text-gray-400 font-medium">
                            Tuesday, March 11, 2026 — All systems operational
                        </p>
                    </div>


                    {/* live status */}
                    <div className="flex items-center gap-2 text-green-500 font-semibold">
                        <span className="w-2 h-2 rounded-full bg-green-500"></span>
                        Live
                    </div>
                </header>


                {/* ================= CONTENT ================= */}
                <div className="p-8">

                    {/* ================= STATS CARDS ================= */}
                    <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6 mb-8">

                        {stats.map((stat, index) => (
                            <div
                                key={index}
                                className={`bg-white rounded-3xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-all duration-300 ${stat.border}`}
                            >
                                <p className="uppercase text-sm tracking-wider text-gray-400 font-bold mb-4">
                                    {stat.title}
                                </p>

                                <h2 className={`text-5xl font-bold mb-3 ${stat.valueColor}`}>
                                    {stat.value}
                                </h2>

                                <p className="text-gray-400 text-sm font-medium">
                                    {stat.description}
                                </p>
                            </div>
                        ))}
                    </div>


                    {/* ================= CHART + ACTIVITY ================= */}
                    <div className="grid lg:grid-cols-2 gap-8 mb-8">

                        {/* ================= CHART ================= */}
                        <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm">

                            <h2 className="text-2xl font-bold text-[#081B35] mb-8">
                                Weekly Appointments
                            </h2>


                            {/* fake chart */}
                            <div className="flex items-end gap-3 h-48">

                                {chartData.map((height, index) => (
                                    <div
                                        key={index}
                                        className="flex-1 flex flex-col items-center gap-3"
                                    >
                                        <div
                                            style={{ height: `${height}%` }}
                                            className={`w-full rounded-t-lg transition-all duration-300 hover:opacity-80
                                            ${index >= 5
                                                    ? "bg-[#00C9AA]"
                                                    : "bg-blue-200"
                                                }`}
                                        ></div>

                                        <span className="text-gray-400 text-sm font-medium">
                                            {[
                                                "Mon",
                                                "Tue",
                                                "Wed",
                                                "Thu",
                                                "Fri",
                                                "Sat",
                                                "Sun",
                                            ][index]}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>


                        {/* ================= RECENT ACTIVITY ================= */}
                        <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm">

                            <h2 className="text-2xl font-bold text-[#081B35] mb-8">
                                Recent Activity
                            </h2>


                            <div className="space-y-6">

                                {activities.map((activity, index) => (
                                    <div
                                        key={index}
                                        className="flex items-start justify-between border-b border-gray-100 pb-4"
                                    >

                                        {/* left */}
                                        <div className="flex items-start gap-4">

                                            <span className={`w-3 h-3 rounded-full mt-2 ${activity.color}`}></span>

                                            <p className="text-[#334155] font-medium leading-7">
                                                {activity.text}
                                            </p>
                                        </div>


                                        {/* time */}
                                        <span className="text-gray-400 text-sm whitespace-nowrap">
                                            {activity.time}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>


                    {/* ================= QUICK ACTIONS ================= */}
                    <div>

                        <h2 className="text-2xl font-bold text-[#081B35] mb-5">
                            Quick Actions
                        </h2>


                        <div className="flex flex-wrap gap-4">

                            <button className="bg-[#00E5C2] hover:bg-[#00C9AA] transition-all duration-300 px-6 py-4 rounded-2xl font-bold text-[#081B35] shadow-sm">
                                + Add Doctor
                            </button>


                            <button className="bg-white border border-gray-300 hover:border-[#00E5C2] hover:text-[#00BFA5] transition-all duration-300 px-6 py-4 rounded-2xl font-semibold text-[#334155]">
                                + Create Time Slot
                            </button>


                            <button className="bg-white border border-gray-300 hover:border-[#00E5C2] hover:text-[#00BFA5] transition-all duration-300 px-6 py-4 rounded-2xl font-semibold text-[#334155]">
                                📋 View All Appointments
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        </section>
    );
}
