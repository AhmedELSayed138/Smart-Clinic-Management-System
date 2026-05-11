import React from 'react'
import Sidebar from '../../Components/Sidebar'
import { Link } from 'react-router'
import { faPeopleGroup, faXmark } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

export default function DoctorDetails({ doctor, close }) {

    const timeslots = ["12.00", "1.00", "2.00", "3.00", "4.00", "5.00", "6.00", "7.00", "8.00", "9.00"]
    return (<>

        <section className='fixed min-h-screen inset-0 bg-black/70 z-50 flex items-center justify-center'>

            <div className=" bg-LightBg p-5 rounded-2xl space-y-14 w-1/2 border-2 border-Border shadow-2xl">

                {/* Top nav */}
                <nav className='flex justify-between items-center'>
                    <div className="dr-name font-semibold text-xl capitalize">{doctor.name}</div>
                    <button onClick={close} className="btn bg-red-600 hover:bg-red-500 text-white"><Link to={"/patient/browsedoctors"}><FontAwesomeIcon icon={faXmark} /></Link></button>
                </nav>

                {/* Doctor Profile */}
                <div className="grid grid-cols-6 rounded-xl bg-white gap-5 ">
                    <div className="grid col-span-3 ">
                        <img className='rounded-xl border-Cyan border-2   ' src={doctor.img} alt="Dr. image" />
                    </div>
                    <div className="grid col-span-3  ">

                        <h2 className='font-semibold text-lg'>{doctor.name}</h2>
                        <p className='-mt-6 text-md text-SoftGray'>{doctor.specialization}</p>
                        <div className="flex flex-col gap-2 *:text-sm ">
                            <span>{doctor.rating}⭐ </span>
                            <span className='flex gap-2'><FontAwesomeIcon className='text-LightNavy' icon={faPeopleGroup} /><span>Reviews: {doctor.reviews}</span></span>
                            <span> Slots: {doctor.slots}</span>
                        </div>
                        <p>{doctor.description}</p>
                    </div>

                </div>
            </div>


        </section>

    </>)
}
