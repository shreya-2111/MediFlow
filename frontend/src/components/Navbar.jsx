import React, { useContext, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import { Menu, X, ChevronDown } from 'lucide-react'

const Navbar = () => {

    const navigate = useNavigate()
    const { token, setToken, userData } = useContext(AppContext)
    const [showMenu, setShowMenu] = useState(false)
    const [showProfileMenu, setShowProfileMenu] = useState(false)

    const logout = () => {
        setToken(false)
        localStorage.removeItem('token')
        navigate('/')
    }

    return (
        <div className='flex items-center justify-between text-sm py-4 mb-5 border-b border-b-gray-400 bg-white sticky top-0 z-50'>
            <div onClick={() => navigate('/')} className='flex items-center gap-2 cursor-pointer group'>
                <img className='w-9 h-9 object-contain group-hover:scale-105 transition-all' src='/logo.png' alt="MediFlow Logo" />
                <span className='text-2xl font-bold text-primary tracking-wider'>MediFlow</span>
            </div>
            <ul className='hidden md:flex items-start gap-5 font-medium text-gray-700'>
                <NavLink to='/'>
                    {({ isActive }) => (
                        <div className='flex flex-col items-center gap-0.5'>
                            <li className={`py-1 cursor-pointer transition-colors ${isActive ? 'text-primary font-semibold' : 'hover:text-black'}`}>HOME</li>
                            <hr className={`border-none outline-none h-0.5 bg-primary w-4/5 m-auto ${isActive ? 'block' : 'hidden'}`} />
                        </div>
                    )}
                </NavLink>
                <NavLink to='/doctors'>
                    {({ isActive }) => (
                        <div className='flex flex-col items-center gap-0.5'>
                            <li className={`py-1 cursor-pointer transition-colors ${isActive ? 'text-primary font-semibold' : 'hover:text-black'}`}>ALL DOCTORS</li>
                            <hr className={`border-none outline-none h-0.5 bg-primary w-4/5 m-auto ${isActive ? 'block' : 'hidden'}`} />
                        </div>
                    )}
                </NavLink>
                <NavLink to='/about'>
                    {({ isActive }) => (
                        <div className='flex flex-col items-center gap-0.5'>
                            <li className={`py-1 cursor-pointer transition-colors ${isActive ? 'text-primary font-semibold' : 'hover:text-black'}`}>ABOUT</li>
                            <hr className={`border-none outline-none h-0.5 bg-primary w-4/5 m-auto ${isActive ? 'block' : 'hidden'}`} />
                        </div>
                    )}
                </NavLink>
                <NavLink to='/contact'>
                    {({ isActive }) => (
                        <div className='flex flex-col items-center gap-0.5'>
                            <li className={`py-1 cursor-pointer transition-colors ${isActive ? 'text-primary font-semibold' : 'hover:text-black'}`}>CONTACT</li>
                            <hr className={`border-none outline-none h-0.5 bg-primary w-4/5 m-auto ${isActive ? 'block' : 'hidden'}`} />
                        </div>
                    )}
                </NavLink>
            </ul>
            <div className='flex items-center gap-4'>
                <button onClick={() => window.open(import.meta.env.VITE_ADMIN_URL || 'http://localhost:5173', '_blank')} className='hidden md:block border border-gray-300 px-4 py-1.5 rounded-full text-gray-600 hover:bg-gray-50 transition-all text-xs'>Admin Panel</button>
                {
                    token && userData
                        ? <div className='relative'>
                            <div onClick={() => setShowProfileMenu(p => !p)} className='flex items-center gap-2 cursor-pointer'>
                                <img className='w-8 h-8 rounded-full object-cover border' src={userData.image || 'https://ui-avatars.com/api/?name=' + userData.name} alt="" />
                                <ChevronDown className={`w-4 text-gray-500 transition-transform ${showProfileMenu ? 'rotate-180' : ''}`} />
                            </div>
                            {showProfileMenu && (
                                <div className='absolute top-12 right-0 text-base font-medium text-gray-600 z-20'>
                                    <div className='min-w-48 bg-white border border-gray-100 shadow-xl rounded-lg flex flex-col p-2 gap-1 text-sm'>
                                        <p onClick={() => { navigate('/my-profile'); setShowProfileMenu(false) }} className='hover:bg-gray-50 hover:text-black cursor-pointer px-4 py-2.5 rounded transition-all'>My Profile</p>
                                        <p onClick={() => { navigate('/my-appointments'); setShowProfileMenu(false) }} className='hover:bg-gray-50 hover:text-black cursor-pointer px-4 py-2.5 rounded transition-all'>My Appointments</p>
                                        <hr className='border-gray-100 my-1' />
                                        <p onClick={() => { logout(); setShowProfileMenu(false) }} className='hover:bg-red-50 hover:text-red-600 cursor-pointer px-4 py-2.5 rounded transition-all font-medium'>Logout</p>
                                    </div>
                                </div>
                            )}
                        </div>
                        : <NavLink to='/login' className='bg-primary text-white px-8 py-3 rounded-full font-light hidden md:block hover:bg-blue-600 transition-all text-center'>Create account</NavLink>
                }
                <Menu onClick={() => setShowMenu(true)} className='w-6 md:hidden cursor-pointer' />
                {/* ---- Mobile Menu ---- */}
                <div className={` ${showMenu ? 'fixed w-full' : 'h-0 w-0'} md:hidden right-0 top-0 bottom-0 z-20 overflow-hidden bg-white transition-all`}>
                    <div className='flex items-center justify-between px-5 py-6'>
                        <div className='flex items-center gap-2'>
                            <img className='w-8 h-8 object-contain' src='/logo.png' alt="MediFlow Logo" />
                            <span className='text-2xl font-bold text-primary tracking-wider'>MediFlow</span>
                        </div>
                        <X onClick={() => setShowMenu(false)} className='w-7 cursor-pointer' />
                    </div>
                    <ul className='flex flex-col items-center gap-2 mt-5 px-5 text-lg font-medium'>
                        <NavLink onClick={() => setShowMenu(false)} to='/'>
                            {({ isActive }) => <p className={`px-4 py-2 rounded inline-block ${isActive ? 'bg-primary text-white font-medium' : 'text-gray-700'}`}>HOME</p>}
                        </NavLink>
                        <NavLink onClick={() => setShowMenu(false)} to='/doctors'>
                            {({ isActive }) => <p className={`px-4 py-2 rounded inline-block ${isActive ? 'bg-primary text-white font-medium' : 'text-gray-700'}`}>ALL DOCTORS</p>}
                        </NavLink>
                        <NavLink onClick={() => setShowMenu(false)} to='/about'>
                            {({ isActive }) => <p className={`px-4 py-2 rounded inline-block ${isActive ? 'bg-primary text-white font-medium' : 'text-gray-700'}`}>ABOUT</p>}
                        </NavLink>
                        <NavLink onClick={() => setShowMenu(false)} to='/contact'>
                            {({ isActive }) => <p className={`px-4 py-2 rounded inline-block ${isActive ? 'bg-primary text-white font-medium' : 'text-gray-700'}`}>CONTACT</p>}
                        </NavLink>
                        {!token && <NavLink onClick={() => setShowMenu(false)} to='/login'><p className='px-4 py-2 rounded inline-block text-primary font-medium'>LOGIN</p></NavLink>}
                        {token && <p onClick={() => { navigate('/my-profile'); setShowMenu(false) }} className='px-4 py-2 rounded inline-block text-gray-700 cursor-pointer'>My Profile</p>}
                        {token && <p onClick={() => { navigate('/my-appointments'); setShowMenu(false) }} className='px-4 py-2 rounded inline-block text-gray-700 cursor-pointer'>My Appointments</p>}
                        {token && <p onClick={() => { logout(); setShowMenu(false) }} className='px-4 py-2 rounded inline-block text-red-500 font-medium cursor-pointer'>Logout</p>}
                        <p onClick={() => { window.open(import.meta.env.VITE_ADMIN_URL || 'http://localhost:5173', '_blank'); setShowMenu(false) }} className='px-4 py-2 rounded inline-block text-gray-700 cursor-pointer border border-gray-300 mt-2'>Admin Panel</p>
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default Navbar
