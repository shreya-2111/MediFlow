import React, { useContext, useEffect } from 'react'
import { DoctorContext } from '../../context/DoctorContext'
import { Calendar, Users, CheckCircle } from 'lucide-react'

const DoctorDashboard = () => {

    const { dToken, dashData, getDashData, cancelAppointment, completeAppointment } = useContext(DoctorContext)

    useEffect(() => {
        if (dToken) getDashData()
    }, [dToken])

    return dashData && (
        <div className='m-5 w-full'>
            <div className='flex flex-wrap gap-3'>
                <div className='flex items-center gap-2 bg-white p-4 min-w-52 rounded border-2 border-gray-100 cursor-pointer hover:scale-105 transition-all'>
                    <CheckCircle className='text-primary w-10 h-10' />
                    <div>
                        <p className='text-xl font-semibold text-gray-600'>{dashData.earnings ?? 0}</p>
                        <p className='text-gray-400'>Earnings</p>
                    </div>
                </div>
                <div className='flex items-center gap-2 bg-white p-4 min-w-52 rounded border-2 border-gray-100 cursor-pointer hover:scale-105 transition-all'>
                    <Calendar className='text-primary w-10 h-10' />
                    <div>
                        <p className='text-xl font-semibold text-gray-600'>{dashData.appointments}</p>
                        <p className='text-gray-400'>Appointments</p>
                    </div>
                </div>
                <div className='flex items-center gap-2 bg-white p-4 min-w-52 rounded border-2 border-gray-100 cursor-pointer hover:scale-105 transition-all'>
                    <Users className='text-primary w-10 h-10' />
                    <div>
                        <p className='text-xl font-semibold text-gray-600'>{dashData.patients}</p>
                        <p className='text-gray-400'>Patients</p>
                    </div>
                </div>
            </div>

            <div className='bg-white mt-6 rounded border'>
                <div className='flex items-center gap-2 px-4 py-3 border-b'>
                    <p className='font-semibold text-gray-600'>Latest Appointments</p>
                </div>
                {dashData.latestAppointments && dashData.latestAppointments.map((item, index) => (
                    <div className='flex items-center gap-3 px-4 py-3 border-b hover:bg-gray-50' key={index}>
                        <img className='w-10 h-10 rounded-full object-cover' src={item.userData?.image} alt="" />
                        <div className='flex-1'>
                            <p className='font-medium text-gray-700'>{item.userData?.name}</p>
                            <p className='text-gray-400 text-xs'>{item.slotDate} — {item.slotTime}</p>
                        </div>
                        {item.cancelled
                            ? <span className='text-red-400 text-xs font-medium'>Cancelled</span>
                            : item.isCompleted
                                ? <span className='text-green-500 text-xs font-medium'>Completed</span>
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

export default DoctorDashboard
