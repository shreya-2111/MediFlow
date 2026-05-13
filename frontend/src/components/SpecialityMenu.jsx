import React from 'react'
import { specialityData } from '../assets/assets'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const SpecialityMenu = () => {
    return (
        <div className='flex flex-col items-center gap-4 py-16 text-gray-800' id='speciality'>
            <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className='text-3xl font-medium'
            >
                Find by Speciality
            </motion.h1>
            <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className='sm:w-1/3 text-center text-sm'
            >
                Simply browse through our extensive list of trusted doctors, schedule your appointment hassle-free.
            </motion.p>
            <div className='flex sm:justify-center items-start gap-4 pt-5 w-full overflow-x-auto no-scrollbar'>
                {specialityData.map((item, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <Link onClick={() => scrollTo(0, 0)} className='flex flex-col items-center text-xs cursor-pointer flex-shrink-0 hover:-translate-y-2 transition-all duration-300 w-16 sm:w-24' to={`/doctors/${item.speciality}`}>
                            <img className='w-16 sm:w-24 mb-2 p-2 bg-blue-50 rounded-full' src={item.image} alt="" />
                            <p className='text-center leading-tight'>{item.speciality}</p>
                        </Link>
                    </motion.div>
                ))}
            </div>
        </div>
    )
}

export default SpecialityMenu
