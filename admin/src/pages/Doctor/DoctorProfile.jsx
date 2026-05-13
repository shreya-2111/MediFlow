import React, { useContext, useEffect, useState } from 'react'
import { DoctorContext } from '../../context/DoctorContext'
import axios from 'axios'
import { toast } from 'react-toastify'

const DoctorProfile = () => {

    const { dToken, profileData, getProfileData, backendUrl, setProfileData } = useContext(DoctorContext)
    const [isEdit, setIsEdit] = useState(false)

    useEffect(() => {
        if (dToken) getProfileData()
    }, [dToken])

    const updateProfile = async () => {
        try {
            const { data } = await axios.post(
                backendUrl + '/api/doctor/update-profile',
                { fees: profileData.fees, address: profileData.address, available: profileData.available },
                { headers: { dToken } }
            )
            if (data.success) {
                toast.success(data.message)
                setIsEdit(false)
                getProfileData()
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
        }
    }

    return profileData && (
        <div className='m-5 w-full'>
            <div className='flex flex-col gap-4 max-w-2xl bg-white rounded border p-6'>
                <div className='flex items-center gap-4'>
                    <img className='w-24 h-24 rounded-full object-cover border' src={profileData.image} alt="" />
                    <div>
                        <p className='text-2xl font-semibold text-gray-700'>{profileData.name}</p>
                        <p className='text-gray-500'>{profileData.speciality} — {profileData.degree}</p>
                        <p className='text-gray-400 text-sm mt-1'>{profileData.experience} experience</p>
                    </div>
                </div>

                <div>
                    <p className='text-sm font-medium text-gray-600 mb-1'>About</p>
                    <p className='text-gray-500 text-sm'>{profileData.about}</p>
                </div>

                <div className='flex items-center gap-2'>
                    <p className='text-sm font-medium text-gray-600'>Appointment Fees:</p>
                    {isEdit
                        ? <input className='border rounded px-2 py-1 text-sm w-24' type='number' value={profileData.fees}
                            onChange={e => setProfileData(prev => ({ ...prev, fees: e.target.value }))} />
                        : <p className='text-gray-500 text-sm'>${profileData.fees}</p>
                    }
                </div>

                <div>
                    <p className='text-sm font-medium text-gray-600 mb-1'>Address</p>
                    {isEdit
                        ? <div className='flex flex-col gap-1'>
                            <input className='border rounded px-2 py-1 text-sm' type='text' value={profileData.address?.line1 || ''}
                                onChange={e => setProfileData(prev => ({ ...prev, address: { ...prev.address, line1: e.target.value } }))} />
                            <input className='border rounded px-2 py-1 text-sm' type='text' value={profileData.address?.line2 || ''}
                                onChange={e => setProfileData(prev => ({ ...prev, address: { ...prev.address, line2: e.target.value } }))} />
                        </div>
                        : <p className='text-gray-500 text-sm'>{profileData.address?.line1}<br />{profileData.address?.line2}</p>
                    }
                </div>

                <div className='flex items-center gap-2'>
                    <input type='checkbox' checked={profileData.available}
                        onChange={() => isEdit && setProfileData(prev => ({ ...prev, available: !prev.available }))} />
                    <p className='text-sm text-gray-600'>Available for appointments</p>
                </div>

                <div>
                    {isEdit
                        ? <button onClick={updateProfile} className='bg-primary text-white px-6 py-2 rounded-full text-sm hover:bg-blue-600 transition-all'>Save</button>
                        : <button onClick={() => setIsEdit(true)} className='border border-primary text-primary px-6 py-2 rounded-full text-sm hover:bg-primary hover:text-white transition-all'>Edit</button>
                    }
                </div>
            </div>
        </div>
    )
}

export default DoctorProfile
