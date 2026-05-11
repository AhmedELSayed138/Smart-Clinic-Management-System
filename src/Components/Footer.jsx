import logo from "../assets/SadatLogo.png"
export default function Footer() {
    return (<>
        {/* Footer */}
        <footer className="bg-[#021124] border-t border-[#163C6D] py-16"> {/* Very dark navy footer */}
            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12">
                <div>
                    <div className="flex items-center gap-3 mb-5">
                        <div className="w-10 h-10 rounded-lg bg-[#00D1C7] flex items-center justify-center text-white font-bold"> {/* Cyan logo */}
                            <img className='rounded-lg' src={logo} alt="" />
                        </div>

                        <h3 className="text-white text-xl font-bold"> {/* White text */}
                            Smart Clinic
                        </h3>
                    </div>

                    <p className="text-SoftGray leading-relaxed pb-4"> {/* Soft blue-gray text */}
                        Booking system for modern clinics.
                    </p>

                </div>

                <div>
                    <h4 className="text-white font-semibold mb-5"> {/* White heading */}
                        Software Team
                    </h4>

                    <ul className="space-y-3 text-[#8FA4C3]"> {/* Soft blue-gray text */}
                        <li>Ahmed Mohamed</li>
                        <li>Adham Mohamed</li>
                        <li>Mazen Mohamed</li>
                        <li>Andallah Tamer</li>
                        <li>Ehab Sayed</li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-white font-semibold mb-5"> {/* White heading */}
                        Supervised By
                    </h4>

                    <ul className="space-y-3 text-[#8FA4C3]"> {/* Soft blue-gray text */}
                        <li>PROF. Dalia Magdy</li>
                        <li>Dr. Mai Hesham</li>

                    </ul>
                </div>

                <div>
                    <h4 className="text-white font-semibold mb-5"> {/* White heading */}
                        Documentation

                    </h4>

                    <ul className="space-y-3 text-[#8FA4C3]"> {/* Soft blue-gray text */}
                        <li>Documentation</li>
                        <li>API Reference</li>
                        <li>Contact</li>
                    </ul>
                </div>
            </div>
        </footer>
    </>)
}
