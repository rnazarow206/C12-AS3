import { IoMdHeart, IoMdHeartEmpty } from "react-icons/io"
import { location, product, star } from "../assets/images"
import { useState } from "react"
import { Link } from "react-router-dom"
import type { ProductCardProps } from '../types/Product'



function ProductCard({data}:{data:ProductCardProps}) {
  const [like, setLike] = useState(false)
  const [added, isAdded] = useState(false)


  return (
    <div className="relative hover:shadow-2xl transition border border-gray-200 rounded-md w-65 h-95 px-2.5 py-5" >
      <Link to={'/'} className="flex flex-col w-full h-full gap-1.5">
        
        <div className="flex justify-center items-center w-59 max-h-32.5">
          <img className="object-cover h-full" src={product} alt="" />
        </div>
        
        <div className="flex gap-px">
          {[...Array(5)].map((_, i) => (
            <img src={star} key={i} className="w-4 h-4 text-blue-500"/>
          ))}
        </div>
        
        <div className="flex flex-row items-center gap-1">
          <img className="w-4 h-4" src={location} alt="" />
          <div className="text-custom-black pb-0.5">Asgabat</div>
        </div>
        
        <div className="text-custom-black">{data.name}</div>
        
        <div className="flex flex-col gap-y-[5px] mb-[10px]">
          <div className="text-[16px] text-custom-blue font-semibold pt-2.5">
            {data.price - (data.price / 100 * data.discount)} TMT
            {
              data.discount > 0 &&
              <del className='text-gray-500 px-2 font-semibold'>{data.price} TMT</del>
            }
          </div>
          <div className="text-[#5F6C72] font-bold">Garasaryna elyeterli</div>
        </div>

     </Link >
     <button onClick={() => setLike(!like)} className="absolute h-10 w-10 bg-gray-100 rounded-full p-2 text-center top-1 right-1">
        {like ? <IoMdHeart size={24} className='text-blue-500 ' /> : <IoMdHeartEmpty size={24} className='text-blue-500 ' />}
      </button>
      
      <button onClick={() => isAdded(!added)} className='relative -top-10 pt-0 w-full transition-all hover:opacity-75 h-10 border-2 border-blue-500 flex justify-center items-center rounded-md'>
          {added 
            ? <svg className="w-6 h-6 my-2" width="100%" height="100%" viewBox="0 0 24 24" fill="none">
              <path fill="#0563e0" d="M7.5 21.75a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM17.25 21.75a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z"></path>
              <path fill="#0563e0" stroke="#0563e0" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3.966 6.75h16.818l-2.475 8.662a1.49 1.49 0 0 1-1.443 1.088H7.884a1.49 1.49 0 0 1-1.443-1.088L3.047 3.544A.75.75 0 0 0 2.325 3H.75"></path>
            </svg>
            : <svg className="w-6 h-6 my-2" width="100%" height="100%" viewBox="0 0 24 24" fill="none"><path fill="#0563e0" d="M7.5 21.75a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM17.25 21.75a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z">
                </path><path fill="" stroke="#0563e0" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3.966 6.75h16.818l-2.475 8.662a1.49 1.49 0 0 1-1.443 1.088H7.884a1.49 1.49 0 0 1-1.443-1.088L3.047 3.544A.75.75 0 0 0 2.325 3H.75"></path>
              </svg>
          }
        </button>
    </div>
  )
}

export default ProductCard