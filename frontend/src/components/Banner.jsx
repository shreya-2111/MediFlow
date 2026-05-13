import React, { useContext } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { AppContext } from '../context/AppContext'

const Banner = () => {
    const navigate = useNavigate()
    const { token } = useContext(AppContext)

    return (
        <div className='flex bg-primary rounded-lg px-6 sm:px-10 md:px-14 lg:px-12 my-20 md:mx-10'>
            {/* ------- Left Side ------- */}
            <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className='flex-1 py-8 sm:py-10 md:py-16 lg:py-24 lg:pl-5'
            >
                <div className='text-xl sm:text-2xl md:text-3xl lg:text-5xl font-semibold text-white'>
                    <p>Book Appointment</p>
                    <p className='mt-4'>With 100+ Trusted Doctors</p>
                </div>
                {!token && (
                    <NavLink to='/login' onClick={() => scrollTo(0, 0)} className='bg-white text-sm sm:text-base text-gray-600 px-8 py-3 rounded-full mt-6 hover:scale-105 transition-all inline-block'>Create account</NavLink>
                )}
            </motion.div>

            {/* ------- Right Side ------- */}
            <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className='hidden md:flex md:w-1/2 lg:w-[370px] items-end justify-center'
            >
                <img className='w-full max-w-sm object-contain' src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=800&h=800" alt="Doctor" />
            </motion.div>
        </div>
    )
}

export default Banner
