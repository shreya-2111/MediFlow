import React from 'react'
import { NavLink } from 'react-router-dom'

const Footer = () => {
    return (
        <div className='md:mx-10'>
            <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
                {/* ---- Left Section ---- */}
                <div>
                    <h1 className='text-2xl font-bold text-primary tracking-wider mb-5'>MediFlow</h1>
                    <p className='w-full md:w-2/3 text-gray-600 leading-6'>MediFlow is a state-of-the-art healthcare platform dedicated to simplifying medical appointment scheduling. We bridge the gap between patients and trusted healthcare specialists, offering a seamless booking experience and comprehensive health management tools.</p>
                </div>
                {/* ---- Center Section ---- */}
                <div>
                    <p className='text-xl font-medium mb-5'>COMPANY</p>
                    <ul className='flex flex-col gap-2 text-gray-600'>
                        <li><NavLink to='/' onClick={() => scrollTo(0,0)} className='hover:text-primary transition-colors'>Home</NavLink></li>
                        <li><NavLink to='/about' onClick={() => scrollTo(0,0)} className='hover:text-primary transition-colors'>About us</NavLink></li>
                        <li><NavLink to='/contact' onClick={() => scrollTo(0,0)} className='hover:text-primary transition-colors'>Contact us</NavLink></li>
                        <li><NavLink to='/privacy-policy' onClick={() => scrollTo(0,0)} className='hover:text-primary transition-colors'>Privacy policy</NavLink></li>
                    </ul>
                </div>
                {/* ---- Right Section ---- */}
                <div>
                    <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
                    <ul className='flex flex-col gap-2 text-gray-600'>
                        <li>+91 0123456789</li>
                        <li>MediFlow@gmail.com</li>
                        <li>Ahmedabad, Gujarat</li>
                    </ul>
                </div>
            </div>
            {/* ---- Copyright Text ---- */}
            <div>
                <hr />
                <p className='py-5 text-sm text-center'>Copyright 2026@ MediFlow - All Right Reserved.</p>
            </div>
        </div>
    )
}

export default Footer
