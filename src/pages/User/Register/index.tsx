import React, { useEffect, useState } from 'react'
import Input from '../../../components/Input'
import { IoIosArrowRoundForward } from 'react-icons/io'
import { useNavigate } from 'react-router-dom';
import { useRegister } from '../../../query/user';
import type { UserDataT, UserLoginDataT } from '../../../types/User';
import { useUserStore } from '../../../store/user';
import toast from 'react-hot-toast';

function index() {
  const [active, setActive] = useState<"phone" | "email">("phone")
  const { setUser } = useUserStore(state => state)
  const navigate = useNavigate()
  const [data, setData] = useState({
    phone: "",
    fullname: "",
    email: "",
    password: "",
    passwordConfirm: "",
  })
  const sendData = () => {  
    localStorage.setItem("user", JSON.stringify(data));
    navigate('/auth/register-info');
  };


  const handleData = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, name } = e.target
    setData({ ...data, [name]: value })
  }
  return (
    <div className='container mx-auto px-20 flex justify-center'>
        <div className='text-black w-120 bg-white border-2 border-gray-200  rounded py-5 px-7 flex-col items-center text-center my-5'>
            <div className='font-semibold text-2xl'>Ulanyjy hasabyny döretmek</div>

            <div className='flex border-b border-gray-300 w-full mt-2'>
            <button onClick={() => setActive && setActive("phone")} className='text-gray-500 w-full py-4 px-3 font-semibold text-md'>Telefon belgisi</button>
            <button onClick={() => setActive && setActive("email")} className='text-gray-500 w-full py-4 px-3 font-semibold text-md'>Email</button>
            
            </div>

            <div>
                {
                active === "phone" ?
                    <div className='my-5 flex flex-col gap-2'>
                        <div className='text-start text-sm'>Telefon belgisi</div>
                        <Input regex={/^(6[0-5]|71)\d{6}$/} key={1} name="phone" label="phone" type="number" defaultValue="+993" onChange={handleData} value={data.phone}/>
                    </div> :
                    <div className=' my-5 flex flex-col gap-2'>
                        <div className=' text-start text-sm'>Email</div>
                        <Input key={2} name="email" label="email" type="email" onChange={handleData} value={data.email} />
                    </div>
                }
            </div>

            <div className='mt-10'>
                <button onClick={()=>{sendData()}} type="submit" className="w-full flex items-center justify-center gap-3 py-3 border bg-custom-blue rounded-[8px] text-white text-sm font-semibold">Agza bolmak<IoIosArrowRoundForward className='w-[24px] h-[24px]'/></button>
            </div>
        </div>
    </div>
  )
}

export default index