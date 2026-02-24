import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useGetAllAddresses } from '../../../../../query/user'
import type { AddressT } from '../../../../../types/User'
import AddressAccordion from './components/AddressAccordion'

function index() {
  const navigate = useNavigate()
  const { data, isLoading } = useGetAllAddresses()


  return (
    <div className='col-span-4'>
        <div className="flex flex-col gap-3">
          {
            data && data.map((address:AddressT,i:number)=>(
              <AddressAccordion key={address.id} data={address} index={i}/>
            ))
          }
          <button onClick={() => navigate('/profile/address/new-address')} className='border-2 border-custom-blue text-custom-blue font-semibold w-full text-sm py-3 rounded-md flex items-center justify-center gap-3 mt-3'>
            Salgyny gosmak
          </button>
        </div>
    </div>
  )
}

export default index