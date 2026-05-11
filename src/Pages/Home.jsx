import React from 'react'
import Navbar from '../Components/Navbar'
import { faArrowRightLong, faMugHot, faStar } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import DrIcon from '../assets/doctorIcon.png'
import logo from '../assets/SadatLogo.png'
import me from '../assets/ME .jpg'
import mazen from '../assets/Mazen.jpeg'
import adham from '../assets/Adham.jpeg'
import Abdallah from '../assets/Abdallah.jpeg'
import eyad from '../assets/Eyad.jpeg'
import { faFigma, faNodeJs, faReact } from '@fortawesome/free-brands-svg-icons'
import Footer from '../Components/Footer'

export default function Home() {
    return (<>

        <Navbar></Navbar>

        <section id='home' className="bg-DarkNavy min-h-screen">
            <div className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-16 items-center">
                {/* Left Content */}
                <div>
                    <p className="text-Cyan uppercase tracking-widest text-sm mb-5">
                        Clinic Appointment Platform
                    </p>

                    <h2 className="text-5xl font-bold text-white leading-tight mb-6">
                        <p>Book Your Clinic</p>
                        <p>Appointment</p>
                        <span className="text-Cyan">In Seconds</span>
                    </h2>

                    <p className="text-SoftGray text-lg leading-relaxed max-w-xl mb-8"> {/* Soft gray-blue text */}
                        No phone calls. No double bookings. Pick a doctor,
                        choose a slot, confirm — done in under 2 minutes.
                    </p>

                    <div className="flex items-center gap-4">
                        <button className="CyanBtn">
                            Book Now
                        </button>

                        <button className="TransparentNavyBtn">
                            Learn More
                        </button>
                    </div>
                </div>

                {/* Right Card */}
                <div className="flex justify-center">
                    <div className="CardDark">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-white text-lg font-semibold">
                                Book Appointment
                            </h3>

                            <div className="flex gap-2">
                                <div className="w-3 h-3 rounded-full bg-Cyan"></div>
                                <div className="w-3 h-3 rounded-full bg-[#34D399]"></div>
                                <div className="w-3 h-3 rounded-full bg-[#60A5FA]"></div>
                            </div>
                        </div>

                        <div className="bg-LightNavy rounded-2xl p-4 mb-5">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-white font-medium">
                                        Dr. Karim Hassan
                                    </p>
                                    <p className="text-SoftGray text-sm">
                                        Internal Medicine
                                    </p>
                                </div>

                                <span className="bg-Cyan text-DarkNavy text-xs px-3 py-1 rounded-full font-semibold"> {/* Cyan badge */}
                                    Available
                                </span>
                            </div>
                        </div>

                        <div className="grid grid-cols-3 gap-3 mb-6">
                            {['9:00 AM', '10:30 AM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'].map((time) => (
                                <button
                                    key={time}
                                    className="bg-LightNavy text-white py-3 rounded-xl   transition font-medium text-sm"
                                >
                                    {time}
                                </button>
                            ))}
                        </div>

                        <button className="CyanBtn w-full hover:bg-Cyan cursor-auto"> {/* Cyan main action button */}
                            Confirm Booking
                        </button>
                    </div>
                </div>
            </div>
        </section>

        {/* How it works Section */}
        <section id='howItWork' className="py-24 bg-LightBg min-h-screen flex flex-col justify-center">
            <div className="max-w-6xl mx-auto px-6 text-center">
                <p className="text-Cyan uppercase tracking-widest text-sm mb-4">
                    How It Works
                </p>

                <h2 className="text-4xl font-bold text-DarkNavy mb-16">
                    Three simple steps
                </h2>

                <div className="grid md:grid-cols-3 gap-12">
                    {[
                        ['01', 'Register & Login', 'Create your account in 30 seconds.'],
                        ['02', 'Browse & Pick Slot', 'Filter doctors by specialization and view available slots in real time.'],
                        ['03', 'Confirm & Track', 'One click confirmation. Track appointment status live.'],
                    ].map(([num, title, desc]) => (
                        <div key={num} className="CardLight">
                            <div className="w-14 h-14 rounded-full bg-Cyan mx-auto flex items-center justify-center text-DarkNavy font-bold mb-6 border border-DarkNavy">
                                {num}
                            </div>

                            <h3 className="text-DarkNavy text-xl font-semibold mb-4">
                                {title}
                            </h3>

                            <p className="text-SoftGray leading-relaxed">
                                {desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* Our Team */}
        <section id='ourTeam' className="py-24 bg-LightBg">
            <div className="max-w-7xl px-6 mx-auto">
                <p className="text-Cyan uppercase tracking-widest text-sm mb-4">
                    SOFTWARE Team
                </p>

                <h2 className="text-3xl font-semibold text-DarkNavy mb-14">
                    Building Tomorrow's Software Today.
                </h2>
                <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4 mt-24">
                    {[
                        ['1', 'Ahmed Mohamed ', 'Code Review', me, <FontAwesomeIcon icon={faMugHot} />],
                        ['2', 'Adham Mohamed', 'Back-End', adham, <FontAwesomeIcon icon={faNodeJs} />],
                        ['3', 'Mazen Mohamed ', 'Back-End', mazen, <FontAwesomeIcon icon={faNodeJs} />],
                        ['4', 'Abdallah Tamer ', 'Front-End', Abdallah, <FontAwesomeIcon icon={faReact} />],
                        ['5', 'Ehab Sayed ', 'UI/UX Design', eyad, <FontAwesomeIcon icon={faFigma} />],
                    ].map(([id, name, track, img, icon]) => (
                        <div key={id} className="CardDark  sm:mt-20 relative min-h-50 text-white border-Cyan border-2  flex flex-col items-center">
                            <div className="image absolute -top-15  ">
                                <img className='w-40 h-40 rounded-full shadow-xs shadow-Cyan/20   object-cover border-2  border-Border' src={img} alt="Team Photo" />
                            </div>
                            <div className="card-cont absolute bottom-5 flex flex-col items-center">
                                <div className="mb-3 text-center">
                                    {name}
                                </div>
                                <div className=" flex gap-2 items-center text-Cyan text-center">
                                    <p>{track}</p>
                                    <p>{icon}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>

        {/* Roles */}
        <section id='roles' className="py-24 bg-white"> {/* White background */}
            <div className="max-w-7xl mx-auto px-6">
                <p className="text-[#00D1C7] uppercase tracking-widest text-sm mb-4"> {/* Cyan text */}
                    User Roles
                </p>

                <h2 className="text-4xl font-bold text-[#0F172A] mb-14"> {/* Dark heading */}
                    Built for everyone in the clinic
                </h2>

                <div className="grid md:grid-cols-3 gap-8">
                    {[
                        ['Patient', ['Book appointments', 'View schedules', 'Track appointment status'], "🤒"],
                        ['Doctor', ['Manage availability', 'View appointments', 'Confirm bookings'], "🧑🏼‍⚕️"],
                        ['Admin', ['Manage users', 'Monitor system', 'Full clinic oversight'], "👨🏼‍💻"],
                    ].map(([role, features, icon]) => (
                        <div
                            key={role}
                            className="CardLight"
                        > {/* Light card background + border */}
                            <div className="w-16 h-16 rounded-2xl bg-[#E6FFFD] flex items-center justify-center text-3xl mb-6">
                                {icon}
                            </div>

                            <h3 className="text-2xl font-bold text-[#0F172A] mb-6"> {/* Dark heading */}
                                {role}
                            </h3>

                            <ul className="space-y-4">
                                {features.map((item) => (
                                    <li
                                        key={item}
                                        className="flex items-center gap-3 text-[#475569]"
                                    > {/* Slate text */}
                                        <span className="text-[#00D1C7]">✔</span> {/* Cyan check */}
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>



        <Footer></Footer>

    </>)
}
