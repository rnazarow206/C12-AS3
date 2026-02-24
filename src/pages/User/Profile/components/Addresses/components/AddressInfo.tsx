import React, { useEffect, useState } from 'react'
import { useAddAddress } from '../../../../../../query/user'
import Input from '../../../../../../components/Input'
import { useNavigate } from 'react-router-dom'

function AddressInfo() {
    const navigate = useNavigate()
  const [data, setData] = useState({
    address: "",
    fullname: "",
    phone: "",
    fullAddress: "",
    description: ""
  })

  const { mutate, isSuccess } = useAddAddress()

  useEffect(() => {
    if (isSuccess) {
      setData({
        address: "",
        fullname: "",
        phone: "",
        fullAddress: "",
        description: ""
      })
    }
  }, )

  const sendData = async () => {
    mutate(data)
  }


  return (
    <div className='col-span-4 flex flex-col gap-4'>
        <div className="grid grid-cols-2 gap-3">
            <div className='flex flex-col gap-2'>
                <div className='text-sm'>Salgy ady*</div>
                <Input label='Salgy ady*' type={'string'} value={data.address} name='address' onChange={(e) => setData({ ...data, [e.target.name]: e.target.value })} />
            </div>
            <div className='flex flex-col gap-2'>
                <div className='text-sm'>Salgynyz</div>
                <Input label='Salgynyz*' type={'string'} value={data.fullAddress} name='fullAddress' onChange={(e) => setData({ ...data, [e.target.name]: e.target.value })} />
            </div>
        </div>
        <div className='flex flex-col gap-2 w-full '>
            <div className='text-sm'>Salgynyz barada ginishleyin</div>
            <Input label='Salgynyz barada ginishleyin*' type={'string'} value={data.description} name='description' onChange={(e) => setData({ ...data, [e.target.name]: e.target.value })} />
        </div>    
        <button onClick={() =>{sendData(),navigate('/profile/address')}} className='border-2 border-custom-blue text-custom-blue font-semibold w-full py-3 rounded-md my-10'>
            Yatda saklamak
        </button>
    </div>
  )
}

export default AddressInfo