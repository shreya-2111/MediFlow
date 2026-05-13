import React from 'react'
import { motion } from 'framer-motion'
import { assets } from '../assets/assets'

const Header = () => {
    return (
        <div className='flex flex-col md:flex-row flex-wrap bg-primary rounded-lg px-6 md:px-10 lg:px-20'>
            {/* --------- Header Left --------- */}
            <motion.div 
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className='md:w-1/2 flex flex-col items-start justify-center gap-4 py-10 m-auto md:py-[10vw] md:mb-[-30px]'
            >
                <p className='text-3xl md:text-4xl lg:text-5xl text-white font-semibold leading-tight md:leading-tight lg:leading-tight'>
                    Book Appointment <br /> With Trusted Doctors
                </p>
                <div className='flex flex-row items-center gap-3 text-white text-sm font-light' style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '12px' }}>
                    <img src={assets.group_profiles} alt="" style={{ width: '110px', minWidth: '110px', height: 'auto', flexShrink: 0 }} />
                    <p style={{ fontSize: '14px', lineHeight: '1.5', textAlign: 'left', margin: 0 }}>Simply browse through our extensive list of trusted doctors, <br className='hidden sm:block' /> schedule your appointment hassle-free.</p>
                </div>
                <a href="#speciality" className='flex items-center gap-2 bg-white px-8 py-3 rounded-full text-gray-600 text-sm m-auto md:m-0 hover:scale-105 transition-all duration-300'>
                    Book appointment <img className='w-3' src={assets.arrow_icon} alt="" />
                </a>
            </motion.div>

            {/* --------- Header Right --------- */}
            <motion.div 
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className='md:w-1/2 relative'
            >
                <img className='w-full md:absolute bottom-0 h-auto rounded-lg' src={assets.header_img} alt="Doctor Banner" />
            </motion.div>
        </div>
    )
}

export default Header
