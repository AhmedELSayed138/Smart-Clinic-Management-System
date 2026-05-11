import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import logo from "../../assets/SadatLogo.png"
import Sidebar from "../../Components/Sidebar";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import DR1 from "../../assets/DR1.jpg"
import DR2 from "../../assets/DR2.jpg"
import DR3 from "../../assets/DR3.jpg"
import DR4 from "../../assets/DR4.jpg"
import DR5 from "../../assets/DR5.jpg"
import DR6 from "../../assets/DR6.jpg"
import DoctorDetails from "./DoctorDetails";
import { Navigate } from "react-router";
import { useState } from "react";


export default function BrowseDoctors() {


    const [search, setSearch] = useState('');

    const [selectDoctor, setSelectDoctor] = useState(null);
    function close() {
        setSelectDoctor(null);
    }

    const doctors = [
        {
            id: 1,
            name: "Dr. Ahmed Hassan",
            specialization: "Pediatrics",
            rating: 4.9,
            reviews: 142,
            slots: 8,
            description:
                "Specialist in interventional cardiology with 12+ years experience.",
            color: "bg-blue-100 text-blue-600",
            img: DR1
        },
        {
            img: DR2,
            id: 2,
            name: "Dr. Sara El-Masry",
            specialization: "Dermatology",
            rating: 4.8,
            reviews: 98,
            slots: 5,
            description:
                "Board-certified dermatologist specializing in acne and cosmetic procedures.",
            color: "bg-green-100 text-green-600",
        },
        {
            id: 3,
            img: DR6,
            name: "Dr. Mohamed Farouk",
            specialization: "Neurology",
            rating: 4.7,
            reviews: 76,
            slots: 3,
            description:
                "Expert neurologist treating migraines and movement disorders.",
            color: "bg-orange-100 text-orange-600",
        },
        {
            id: 4,
            img: DR4,
            name: "Dr. Nour Khalil",
            specialization: "Pediatrics",
            rating: 4.9,
            reviews: 211,
            slots: 6,
            description:
                "Dedicated pediatrician focused on preventive care and child growth.",
            color: "bg-cyan-100 text-cyan-600",
        },
        {
            id: 5,
            img: DR5,
            name: "Dr. Karim Soliman",
            specialization: "General Practice",
            rating: 4.6,
            reviews: 189,
            slots: 10,
            description:
                "Comprehensive general practice from routine checkups to chronic disease management.",
            color: "bg-lime-100 text-lime-700",
        },
        {
            id: 6,
            img: DR3,
            name: "Dr. Layla Ibrahim",
            specialization: "Orthopedics",
            rating: 4.8,
            reviews: 134,
            slots: 0,
            description:
                "Orthopedic surgeon specializing in sports injuries and joint replacement.",
            color: "bg-pink-100 text-pink-600",
        },
    ];

    const categories = [
        "All Specializations",
        "Cardiology",
        "Dermatology",
        "Neurology",
        "Pediatrics",
        "General Practice",
        "Orthopedics",
    ];

    return (<>
        <section className="min-h-screen flex bg-LightBg">
            <Sidebar role={"Patient"} ></Sidebar>
            {/* ================= MAIN CONTENT ================= */}
            <main className="flex-1">

                {/* ================= TOP BAR ================= */}
                <header className="h-20 bg-white border-b  border-gray-200 px-8 flex w-full items-center justify-between">

                    <div>
                        <h2 className="text-3xl font-bold text-DarkNavy">
                            Browse Doctors
                        </h2>
                    </div>


                    {/* search */}
                    <div className="relative w-80">
                        <input
                            onInput={(e) => setSearch(e.target.value)}
                            type="text"
                            placeholder="Search doctors..."
                            className="w-full border text-Cyan placeholder:text-SoftGray border-SoftGray rounded-2xl px-5 py-3 bg-white outline-none focus:border-2 focus:border-Cyan"
                        />

                        <span className="absolute right-4 top-3.5  text-Cyan">
                            <FontAwesomeIcon icon={faMagnifyingGlass} />
                        </span>
                    </div>
                </header>


                {/* ================= CONTENT ================= */}
                <div className="p-8 ">


                    {/* ================= DOCTORS GRID ================= */}
                    <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">

                        {doctors.filter((doctor) => {
                            return search === '' ? doctor : doctor.name.toLowerCase().includes(search.toLowerCase())
                        }).map((doctor) => (
                            <div
                                key={doctor.id}
                                className="CardLight"
                            >

                                {/* top */}
                                <div className="flex gap-4 mb-5">

                                    {/* avatar */}
                                    <div className="  ">
                                        <img className="w-18 h-18 rounded-full  border object-cover" src={doctor.img} alt="image" />
                                    </div>

                                    {/* info */}
                                    <div>
                                        <h3 className="text-2xl font-bold text-DarkNavy mb-2">
                                            {doctor.name}
                                        </h3>

                                        <span
                                            className={`px-3 py-1 rounded-full text-sm font-medium ${doctor.color}`}
                                        >
                                            {doctor.specialization}
                                        </span>

                                        <p className="mt-2 text-orange-500 text-sm">
                                            ⭐ {doctor.rating} · {doctor.reviews} reviews
                                        </p>
                                    </div>
                                </div>


                                {/* divider */}
                                <div className="h-px bg-gray-200 mb-5"></div>


                                {/* description */}
                                <p className="text-gray-500 leading-8 mb-8">
                                    {doctor.description}
                                </p>


                                {/* bottom */}
                                <div className="flex items-center justify-between">

                                    <button className="text-sm text-[#00BFA5] font-semibold">
                                        {doctor.slots} slots today
                                    </button>

                                    {doctor.slots > 0 ? (
                                        <button
                                            onClick={() => setSelectDoctor(doctor)}
                                            className="CyanBtn text-sm">
                                            BOOK Appointment→
                                        </button>
                                    ) : (
                                        <button className="unavailableBtn text-sm">
                                            Unavailable Appointments
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>



                </div>
                {selectDoctor && <DoctorDetails close={close} doctor={selectDoctor}></DoctorDetails>}

            </main>
        </section>
    </>);
}

