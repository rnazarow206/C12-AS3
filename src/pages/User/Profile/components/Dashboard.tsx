import React from 'react'
import Stats from './Stats'
import { useGetUser } from '../../../../query/user'
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const navigate = useNavigate()
  const { data: user} = useGetUser();

  return (
    <>
      <div className='col-span-3'>
        <div className='w-full flex flex-col h-95 rounded-md border border-gray-200  overflow-hidden'>
          <div className='text-sm border-b border-gray-200 py-5 px-4'>Ulanyjy barada maglumatlar</div>
          <div className='py-20 px-4'>
            <div className='font-semibold'>{user?.fullname}</div>
            <div className='flex flex-col pt-3 text-sm gap-1'>
              <div>Telefon belgisi:{user?.phone}</div>
              <div>Email:{user?.email}</div>
              <div>Doglan guni:{user?.bi}</div>
            </div>
            <button onClick={() => navigate('/profile/settings')} className="w-full justify-end mt-12 py-3 px-4 border-2 border-blue-600 text-blue-600 font-semibold rounded-lg transition-colors">
              Maglumatlary üýtgetmek
            </button>
          </div>
          <div></div>
        </div>
      </div>
      <div className='col-span-1'><Stats/></div>
    </>
  )
}

export default Dashboard