import { useFormik } from 'formik'
import logo from '../assets/SadatLogo.png'
import * as yup from 'yup'
import { Link, Navigate, useNavigate } from 'react-router'
import { useState } from 'react'

export default function Login() {

    const passRegex = /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/
    const navigate = useNavigate('')

    const [role, setRole] = useState('');

    const validation = yup.object({
        userName: yup.string().required("required field").min(3, "Please enter more than 2 chars"),
        password: yup.string().required("required field").matches(passRegex, "Wrong Password !")
    })

    function signin() {
        navigate(`/${role}`)
    }

    const formik = useFormik({
        initialValues: {
            userName: '',
            password: '',
        },
        validationSchema: validation,
        onSubmit: signin
    })


    return (
        <>
            <section className=' min-h-screen'>
                <div className=" flex  ">
                    <div className="left bg-DarkNavy border-r-2 border-Border min-h-screen p-20  w-3/5">
                        <div className="logo py-15 text-2xl font-semibold flex items-center gap-3">
                            <img className='w-10  rounded-lg ' src={logo} alt="Sadat Academy Logo" />
                            <h1 className='text-white'>Smart Clinic Management System</h1>
                        </div>
                        <div className="greeting">
                            <p className='text-white font-semibold text-4xl tracking-widest'>Welcome Back to <br /> <span className='text-Cyan'>Smart Clinic</span> <br />System</p>
                        </div>
                        <p className='text-SoftGray pt-10'>Your Clinic Management Platform.</p>
                    </div>


                    {/* right side */}

                    <div className="right w-2/5 bg-LightNavy">
                        <div className=" p-20 text-center space-y-7">
                            <header>
                                <h2 className='font-semibold text-3xl text-white'>Sign In</h2>
                                <p className='text-SoftGray text-sm font-thin pt-2'>Enter Your Role to continue</p>
                            </header>
                            <div className="btns flex gap-2 ">
                                {[['1', 'Patient', '🙋🏼'], ['2', 'Doctor', '🧑🏼‍⚕️'], ['3', 'Admin', '👨🏼‍💻']].map(([id, role, icon]) => (
                                    <button key={id} onClick={() => setRole(role.toLowerCase())} className="cursor-pointer focus:bg-LightNavy focus:border-Cyan hover:bg-LightNavy hover:border-Cyan CardDark text-center text-Cyan">
                                        <p>{icon}</p>
                                        <span>{role}</span>

                                    </button>
                                ))}
                            </div>
                            <form className='flex flex-col gap-2 ' onSubmit={formik.handleSubmit}>
                                <input
                                    className='input '
                                    placeholder='Enter Your User-Name please'
                                    type="text"
                                    name='userName'
                                    value={formik.values.userName}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                />
                                {formik.errors.userName && formik.touched.userName && <p className='text-Cyan text-left'> {formik.errors.userName} !</p>}
                                <input
                                    className='input '
                                    placeholder='Enter Your Password please'
                                    type="password"
                                    name='password'
                                    value={formik.values.password}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                />
                                {formik.errors.password && formik.touched.password && <p className='text-Cyan text-left'>{formik.errors.password}</p>}
                                <div className='relative'>
                                    <p className='absolute underline text-Cyan right-0  '>Forget Password</p>
                                </div>
                                <button
                                    type='submit'
                                    className='CyanBtn mt-8'
                                >
                                    Sign In
                                </button>
                            </form>
                            <div className=" relative h-0.5 w-full bg-Border/70 my-5 rounded-2xl">
                                <span className='absolute left-1/2 -translate-1/2  px-5 bg-LightNavy'>OR</span>
                            </div>
                            <div className='flex gap-1 justify-center pt-4'>
                                <p>Do you haven't Account?</p>
                                <button className='text-Cyan cursor-pointer hover:underline'><Link to={"/signup"}>Create One</Link></button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </>
    )
}
