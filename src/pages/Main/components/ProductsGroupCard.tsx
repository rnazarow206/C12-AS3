import { IoMdHeart, IoMdHeartEmpty } from "react-icons/io"
import { useState } from "react"
import { Link } from "react-router-dom"
import { productsgroup } from "../../../assets/images"
// import type { ProductCardProps } from '../types/Product'



function ProductsGroupCard() {


  return (
    <>
      <Link to={'/'} className="relative hover:shadow-xl transition flex flex-col border border-gray-200 rounded-md w-[215px] h-[260px] px-2.5 py-5 gap-1.5 text-center">
        
        <div className="flex justify-center items-center w-20 h-30 mx-auto">
          <img className="object-cover h-full" src={productsgroup} alt="" />
        </div>
        
        
        <div className="text-custom-black font-semibold">Gereklide taze harytlar</div>

     </Link >
    </>
  )
}

export default ProductsGroupCard