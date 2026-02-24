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
    })

    setUser(JSON.parse(localStorage.getItem("user") || "{}"))
    setToken(localStorage.getItem("token") || "")

  }, [isSuccess])


  return (
    <div className='container mx-auto px-20 flex justify-center'>
        <div className='text-black w-120 bg-white border-2 border-gray-200  rounded py-5 px-7 flex-col items-center text-center my-5'>
            <div className='font-semibold text-2xl'>Açar sözi täzelemek</div>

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
            </div>

            <div className='mt-10'>
                <button onClick={() => {
                sendData();
                navigate('/');
                }} type="submit" className="w-full flex items-center justify-center gap-3 py-3 border bg-custom-blue rounded-[8px] text-white text-sm font-semibold">Belgi ugratmak<IoIosArrowRoundForward className='w-[24px] h-[24px]'/></button>
            </div>
            
            <div className='flex flex-col py-5 gap-2 text-gray-500'>
                <div className='flex flex-row gap-3 text-sm'>
                    <div className='text-start '>Siz eyyam agzamy ??</div>
                    <button onClick={()=>navigate('/auth/login')} className="text-orange-400 ">Iceri girin</button>
                </div>
                <div className='flex flex-row gap-3 text-sm'>
                    <div className='text-start '>Siz agza dalmi?</div>
                    <button onClick={()=>navigate('/auth/register')} className="text-orange-400 ">Agza bolmak</button>
                </div>
            </div>
        </div>
    </div>
  )
}


export default index