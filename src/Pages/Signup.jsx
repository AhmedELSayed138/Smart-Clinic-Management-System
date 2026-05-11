import { useFormik } from 'formik'
import logo from '../assets/SadatLogo.png'
import * as yup from 'yup'
import { Link, useNavigate } from 'react-router'
import { useState } from 'react'

export default function Signup() {
    const [role, setRole] = useState('')

    const navigate = useNavigate('')
    const passRegex = /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/

    const validation = yup.object({
        Name: yup.string().required("required field").min(3, "Please enter more than 2 chars"),
        password: yup.string().required("required field").matches(passRegex, "Password must be Minimum eight characters, at least one upper case English letter, one lower case English letter, one number and one special character"),
        Email: yup.string().email("Enter a Valid Email please").required("required filed"),
        // RePassword: yup.string().required("required field").oneOf([yup.Reference(password)])
    })

    function signup() {
        navigate(`/${role}`)
    }

    const formik = useFormik({
        initialValues: {
            Name: '',
            password: '',
            Email: '',
            RePassword: ''
        },
        validationSchema: validation,
        onSubmit: signup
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
                            <p className='text-white font-semibold text-4xl tracking-widest'>Create Your <br /> <span className='text-Cyan'>Smart Clinic</span> <br />Account</p>
                        </div>
                        <p className='text-SoftGray pt-10'>Your Clinic Management Platform.</p>
                    </div>


                    {/* right side */}

                    <div className="right w-2/5 bg-LightNavy">
                        <div className=" p-20 text-center space-y-7">
                            <header>
                                <h2 className='font-semibold text-3xl text-white'>Create Account</h2>
                                <p className='text-SoftGray text-sm font-thin pt-2'>Register to access Smart Clinic</p>
                            </header>
                            <div className="btns flex gap-2 ">
                                {[['1', 'Patient', '🙋🏼'], ['2', 'Doctor', '🧑🏼‍⚕️'], ['3', 'Admin', '👨🏼‍💻']].map(([id, jop, icon]) => (
                                    <button onClick={() => setRole(jop.toLocaleLowerCase())} key={id} className={`  ${jop.toLocaleLowerCase() === role ? 'bg-LightNavy border-Cyan' : ''} cursor-pointer focus:bg-LightNavy focus:border-Cyan hover:bg-LightNavy hover:border-Cyan CardDark text-center text-Cyan`}>
                                        <p>{icon}</p>
                                        <span>{jop}</span>
                                    </button>
                                ))}
                            </div>
                            <form className='flex flex-col gap-2 ' onSubmit={formik.handleSubmit}>
                                <input
                                    className='input '
                                    placeholder='Enter Your Name please'
                                    type="text"
                                    name='Name'
                                    value={formik.values.Name}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                />
                                {formik.errors.Name && formik.touched.Name && <p className='text-Cyan text-left'> {formik.errors.Name} !</p>}
                                <input
                                    className='input '
                                    placeholder='Enter Your Email please'
                                    type="email"
                                    name='Email'
                                    value={formik.values.Email}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                />
                                {formik.errors.Email && formik.touched.Email && <p className='text-Cyan text-left'> {formik.errors.Email} !</p>}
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
                                <input
                                    className='input '
                                    placeholder='Confirm Password please'
                                    type="password"
                                    name='RePassword'
                                    value={formik.values.RePassword}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                />
                                {formik.errors.RePassword && formik.touched.RePassword && <p className='text-Cyan text-left'>{formik.errors.RePassword}</p>}

                                <button
                                    type='submit'
                                    className='CyanBtn mt-8'
                                >
                                    Create Account
                                </button>
                            </form>
                            <div className=" relative h-0.5 w-full bg-Border/70 my-5 rounded-2xl">
                                <span className='absolute left-1/2 -translate-1/2  px-5 bg-LightNavy'>OR</span>
                            </div>
                            <div className='flex gap-1 justify-center pt-4'>
                                <p>Do you have Account?</p>
                                <button className='text-Cyan cursor-pointer hover:underline'><Link to={"/login"}>Signin</Link></button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </>
    )
}
