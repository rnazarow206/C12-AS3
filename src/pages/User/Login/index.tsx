import React, { useEffect, useState } from 'react'
import { IoIosArrowRoundForward } from 'react-icons/io'
import { useNavigate } from 'react-router-dom';
import { useLogin } from '../../../query/user';
import { useUserStore } from '../../../store/user';
import Input from '../../../components/Input';

function index() {
    const [active, setActive] = useState<"phone" | "email">("phone")
    const navigate = useNavigate();
    const [data, setData] = useState({
    phone: "",
    email: "",
    password: "",
  })
  const [dataForget, setDataForget] = useState("")
  const { mutate, isSuccess } = useLogin()
  const { token,user,setUser, setToken } = useUserStore(state => state)
  const handleData = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, name } = e.target
    setData({ ...data, [name]: value })
  }

  const sendData = () => {
    mutate(data)
  }

  useEffect(() => {
    setData({
      phone: "",
      email: "",
      password: "",
    })

    setUser(JSON.parse(localStorage.getItem("user") || "{}"))
    setToken(localStorage.getItem("token") || "")

  }, [isSuccess])

  const sendDataForget = () => {
    console.log(dataForget)
  }


  return (
    <div className='container mx-auto px-20 flex justify-center'>
        <div className='text-black w-120 bg-white border-2 border-gray-200  rounded py-5 px-7 flex-col items-center text-center my-5'>
            <div className='font-semibold text-2xl'>Iceri girmek</div>

            <div className='flex border-b border-gray-300 w-full mt-2'>
            <button onClick={() => setActive && setActive("phone")} className='text-gray-500 w-full py-4 px-3 font-semibold text-md'>Telefon belgisi</button>
            <button onClick={() => setActive && setActive("email")} className='text-gray-500 w-full py-4 px-3 font-semibold text-md'>Email</button>
            
            </div>

            <div>
                {
                active === "phone" ?
                    <div className='my-5 flex flex-col gap-2'>
                        <div className='text-start text-sm'>Telefon belgisi</div>
                        <Input enterFunc={sendData} regex={/^(6[0-5]|71)\d{6}$/} key={1} name="phone"label="phone" type="number" defaultValue="+993" onChange={handleData} value={data.phone} />
                    </div> :
                    <div className=' my-5 flex flex-col gap-2'>
                        <div className=' text-start text-sm'>Email</div>
                        <Input enterFunc={sendData} key={2} name="email" label="email" type="email" onChange={handleData} value={data.email} />
                    </div>
                }

                <div className='flex flex-col mb-3 gap-3'>
                    <div className='flex flex-row justify-between text-sm'>
                        <div className='text-start '>Acar sozi</div>
                        <button onClick={()=>navigate('/auth/forget-password')} className="text-orange-400 ">Açar sözümi unutdynyzmy?</button>
                    </div>
                    <Input enterFunc={sendData} name='password' label="password" type='password' onChange={handleData} value={data.password}  />
                </div>
            </div>

            <div className='mt-10'>
                <button onClick={() => {
                sendData();
                navigate('/');
                }} type="submit" className="w-full flex items-center justify-center gap-3 py-3 border bg-custom-blue rounded-[8px] text-white text-sm font-semibold">Içeri girmek<IoIosArrowRoundForward className='w-[24px] h-[24px]'/></button>
            </div>

            <div className='relative flex justify-center my-3'>
                <div className='absolute top-3.5 border-b border-gray-300 w-full'></div>
                <div className='z-10 text-sm bg-white text-gray-500 px-2'>Siz agza dalmi?</div>
            </div>

            <div className=''>
                <button  onClick={()=>navigate('/auth/register')} type="submit" className="w-full flex items-center justify-center gap-3 py-3 border border-custom-blue rounded-[8px] text-custom-blue text-sm font-semibold">Ulanyjy hasabyny döretmek</button>
            </div>
        </div>
    </div>
  )
}

export default index