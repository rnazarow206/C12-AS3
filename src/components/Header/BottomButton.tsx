import { useState, type ReactNode } from 'react'
import { IoIosArrowUp } from "react-icons/io"


type ButtonProps = {
  ikon?: ReactNode;
  title?: string;
  action?: () => void;
  active?:boolean
}

function BottomButton({ ikon, title, active,action }: ButtonProps) {
  return (
    <div className="inline-block"> 
      <button 
        onClick={action} 
        className={'flex items-center gap-1 w-max font-semibold text-sm py-2 px-6 rounded-lg transition-all '+ (active ? "bg-custom-blue text-white" : "bg-gray-100")} 
        
      > 
        {title && <span>{title}</span>}
        {ikon && (active ? <span>{ikon}</span> : <span><IoIosArrowUp size={20}/></span>)}
      </button>
    </div>
  )
}

export default BottomButton