import React, { useState } from 'react'
import Input from '../../../../components/Input'
import toast from 'react-hot-toast'
import { useUpdateUser } from '../../../../query/user'
import { useUserStore } from '../../../../store/user'
import type { UserLoginDataT } from '../../../../types/User'
import { BiPencil } from 'react-icons/bi'

function Settings() {
  const { setUser } = useUserStore(state => state)
  const { mutate } = useUpdateUser()
  const [data, setData] = useState<UserLoginDataT>({
    id: JSON.parse(localStorage.getItem("user")!).id,
    phone: JSON.parse(localStorage.getItem("user")!).phone,
    fullname: JSON.parse(localStorage.getItem("user")!).fullname,
    address: JSON.parse(localStorage.getItem("user") || "").address,
    gender: JSON.parse(localStorage.getItem("user") || "").gender,
    birthDate: JSON.parse(localStorage.getItem("user") || "").birthDate,
    cashback: JSON.parse(localStorage.getItem("user") || "0").cashback,
  })
  const sendData = () => {
    if(!data.fullname){
      toast.error("Boshluklary dolduryn!!!")
      return
    }
    setUser(data)
    mutate(data)
    localStorage.setItem("user",JSON.stringify(data))
  }

  return (
    <div className='col-span-4'>
      <div className='w-full flex flex-col h-75 rounded-md border border-gray-200  overflow-hidden p-4'>
        <div className='font-semibold text-xl mb-3'>Musderi sazlamalary</div>
        <div className='grid grid-cols-2 gap-3'>
          <div className='flex flex-col gap-1'>
            <div className='text-sm'>Doly adynyz</div>
            <Input label={"Doly adynyz*"} type="string" name='fullname' onChange={(e) => setData({ ...data, [e.target.name]: e.target.value })} value={data.fullname} />
          </div>
          <div className='flex flex-col gap-1'>
            <div className='text-sm'>Telefon belginiz</div>
            <Input label={"Telefon"} type="string" defaultValue='+993' name='phone' onChange={() => { }} value={data.phone} />
          </div>
          <div className='flex flex-col gap-1'>
            <div className='text-sm'>Email</div>
            <Input label={"Email"} type="string" name='email' onChange={(e) => setData({ ...data, [e.target.name]: e.target.value })} value={data.email} />
          </div>
          <div className='flex flex-col gap-1'>
            <div className='text-sm'>Doglan senaniz</div>
            <Input label={"Doglan senaniz"} type="date" name='birthDate' onChange={(e) => setData({ ...data, [e.target.name]: e.target.value })} value={data.birthDate} />
          </div>
          
          
          
          <button onClick={sendData} className='bg-custom-blue text-white font-semibold w-75 text-sm py-3 rounded-md flex items-center justify-center gap-3 mt-3'>
            Yatda saklamak
            <BiPencil size={'20px'}/>
          </button>
        </div>
      </div>
    </div>
  )
}

export default Settings