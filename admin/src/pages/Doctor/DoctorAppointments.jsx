import React, { useContext, useEffect } from 'react'
import { DoctorContext } from '../../context/DoctorContext'

const DoctorAppointments = () => {

    const { dToken, appointments, getAppointments, cancelAppointment, completeAppointment } = useContext(DoctorContext)

    useEffect(() => {
        if (dToken) getAppointments()
    }, [dToken])

    return (
        <div className='w-full max-w-6xl m-5'>
            <p className='mb-3 text-lg font-medium'>My Appointments</p>
            <div className='bg-white border rounded text-sm max-h-[80vh] min-h-[60vh] overflow-y-scroll'>
                <div className='hidden sm:grid grid-cols-[0.5fr_3fr_3fr_1fr_1fr] py-3 px-6 border-b font-medium text-gray-600'>
                    <p>#</p>
                    <p>Patient</p>
                    <p>Date & Time</p>
                    <p>Fees</p>
                    <p>Actions</p>
                </div>
                {appointments.map((item, index) => (
                    <div className='flex flex-wrap justify-between max-sm:gap-2 sm:grid sm:grid-cols-[0.5fr_3fr_3fr_1fr_1fr] items-center text-gray-500 py-3 px-6 border-b hover:bg-gray-50' key={index}>
                        <p className='max-sm:hidden'>{index + 1}</p>
                        <div className='flex items-center gap-2'>
                            <img className='w-8 h-8 rounded-full object-cover' src={item.userData?.image} alt="" />
                            <p>{item.userData?.name}</p>
                        </div>
                        <p>{item.slotDate}, {item.slotTime}</p>
                        <p>₹{item.amount}</p>
                        {item.cancelled
                            ? <p className='text-red-400 text-xs font-medium'>Cancelled</p>
                            : item.isCompleted
                                ? <p className='text-green-500 text-xs font-medium'>Completed</p>
                                : <div className='flex gap-2'>
                                    <button onClick={() => cancelAppointment(item._id)} className='text-red-500 border border-red-400 rounded px-2 py-1 text-xs'>Cancel</button>
                                    <button onClick={() => completeAppointment(item._id)} className='text-green-500 border border-green-400 rounded px-2 py-1 text-xs'>Done</button>
                                </div>
                        }
                    </div>
                ))}
            </div>
        </div>
    )
}

export default DoctorAppointments
