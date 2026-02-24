import React, { useState } from 'react'
import Input from '../../../components/Input'
import toast from 'react-hot-toast'
import { useUserStore } from '../../../store/user'
import { useNavigate } from 'react-router-dom'
import { useRegister } from '../../../query/user'
import type { UserDataT } from '../../../types/User'
import { IoIosArrowRoundForward } from 'react-icons/io'

function index() {
  const { setUser } = useUserStore(state => state)
  const navigate = useNavigate()
  const { mutate, isSuccess } = useRegister()
  const [data, setData] = useState<UserDataT>(() => {
    const saved = localStorage.getItem("user");
    const parsed = saved ? JSON.parse(saved) : {};
    return {
      phone: parsed.phone || "",
      email: parsed.email || "",
      fullname: "",
      password: "",
      passwordConfirm: "",
    };
  });
  const sendData = () => {
    if (data.password !== data.passwordConfirm) {
      alert("Password bilen confirm password gabat gelenok")
      return
    }
    mutate(data, {
      onSuccess: () => {
        toast.success("Hasabyňyz döredildi!");
        localStorage.removeItem("user");
        navigate('/profile');
      },
      onError: (err) => {
        alert("Hasap döretmekde ýalňyşlyk boldy");
      }
    });
  }


  const handleData = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, name } = e.target
    setData({ ...data, [name]: value })
  }
  return (
    <div className='container mx-auto px-20 flex justify-center'>
        <div className='text-black w-120 bg-white border-2 border-gray-200  rounded py-5 px-7 flex-col items-center text-center my-5'>
            <div className='font-semibold text-2xl'>Ulanyjy hasabyny döretmek</div>

            <div className='my-3 flex flex-col gap-2'>
              <div className='text-start text-sm'>Doly adynyz</div>
              <Input name='fullname' label="Fullname" type='text' onChange={handleData} value={data.fullname}/>
            </div>
            <div className='my-3 flex flex-col gap-2'>
              <div className='text-start text-sm'>Açar sözi</div>
              <Input name='password' label="Password" type='password' onChange={handleData} value={data.password} />
            </div>
            <div className='my-3 flex flex-col gap-2'>
              <div className='text-start text-sm'>Açar sözi tassyklamak</div>
              <Input name='passwordConfirm' label="Password Confirm" type='password' onChange={handleData} value={data.passwordConfirm}/>
            </div>

            <div className='mt-10'>
                <button onClick={() => sendData()} type="submit" className="w-full flex items-center justify-center gap-3 py-3 border bg-custom-blue rounded-[8px] text-white text-sm font-semibold">Agza bolmak<IoIosArrowRoundForward className='w-[24px] h-[24px]'/></button>
            </div>
        </div>
    </div>
  )
}
export default index