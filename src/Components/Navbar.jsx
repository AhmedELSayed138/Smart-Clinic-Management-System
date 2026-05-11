import { faArrowRightLong } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import logo from "../assets/SadatLogo.png";
import { Link, Navigate } from "react-router";

export default function Navbar() {
    return (<>

        <header className="bg-[#031633] border-b border-Border sticky top-0 z-50"> {/* Dark navy background + muted blue border */}
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div>
                        <img className="w-10 h-10 rounded-lg hover:animate-pulse" src={logo} alt="" />
                    </div>
                    <h1 className="text-white text-xl font-bold"> {/* White text */}
                        <a href="#home">Smart Clinic</a>
                    </h1>
                </div>

                <nav>
                    <ul className="hidden md:flex items-center gap-8 text-[#C7D2E0] text-sm"> {/* Light muted blue text */}
                        <li className="hover:text-[#00D1C7] transition"> {/* Cyan hover */} <a href="#howItWork">How it works</a> </li>
                        <li className="hover:text-[#00D1C7] transition"> {/* Cyan hover */}<a href="#ourTeam">Our Team</a></li>
                        <li className="hover:text-[#00D1C7] transition"> {/* Cyan hover */}<a href="#roles">Roles</a></li>
                    </ul>
                </nav>

                <div className="flex items-center gap-3">
                    <Link to={"/login"}><button className="TransparentNavyBtn">Sign In</button></Link>
                    <Link to={"/signup"}><button className="CyanBtn">Get Started</button></Link>
                </div>
            </div>
        </header >

    </>)
}
