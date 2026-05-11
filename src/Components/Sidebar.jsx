import logo from "../assets/SadatLogo.png"
import { NavLink } from "react-router"
import BrowseDoctors from "../Pages/Patient/BrowseDoctors"
import MyAppointments from "../Pages/Patient/MyAppointments"
import Profile from "../Pages/Patient/Profile"

export default function Sidebar({ role }) {

    const sidebarLinks = {
        Patient: [
            {
                label: "Browse Doctors",
                navigate: "/patient/browsedoctors",
            },
            {
                label: "My Appointments",
                navigate: "/patient/myappointments",
            },
            {
                label: "My Profile",
                navigate: "/patient/profile",
            },
        ],
        Doctor: [
            {
                label: "My Schedule",
                navigate: "/doctor/schedule",
            },
            {
                label: "My Profile",
                navigate: "/doctor/profile",
            },
        ],
        Admin: [
            {
                label: "Clinic Overview",
                navigate: "/admin/overview",
            },
            {
                label: "Clinic Appointments",
                navigate: "/admin/appointments",
            },
            {
                label: "Manage Doctors",
                navigate: "/admin/managedoctors",
            },
            {
                label: "Manage Slots",
                navigate: "/admin/manageslots",
            },
        ]
    }

    return (

        <aside className="w-64 bg-[#0B1F3A] border-r border-[#163257] sticky top-0 max-h-screen flex flex-col">
            {/* logo */}
            <div className="h-24 px-6 flex items-center gap-3 border-b border-[#163257]">
                <div className="w-10 h-10 rounded-xl bg-[#00E5C2] flex items-center justify-center font-bold text-[#081B35]">
                    <img className="rounded-xl w-10 h-10" src={logo} alt="" />
                </div>
                <h1 className="text-2xl font-bold text-white">
                    Smart<span className="text-[#00E5C2]">Clinic</span>
                </h1>
            </div>
            {/* navigation */}
            <div className="flex-1 p-4">
                <p className="text-SoftGray text-xs uppercase tracking-widest mb-6">
                    {role}
                </p>
                <nav className="space-y-3 *:cursor-pointer">
                    {sidebarLinks[role].map((role, index) => (
                        <NavLink
                            key={index}
                            className={({ isActive }) => (!isActive ? "w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-gray-300 hover:bg-LightNavy transition-all duration-300" : "w-full flex items-center gap-3 px-4 py-3 rounded-2xl bg-CardBg text-Cyan border border-MintGreen/50")}
                            to={role.navigate}>
                            <button className="cursor-pointer">
                                {role.label}
                            </button>
                        </NavLink>
                    ))}
                </nav>
            </div>
        </aside >)
}
