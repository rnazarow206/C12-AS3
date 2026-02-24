{/* <input placeholder="+993(XX)- XXXXXX" className="w-full outline-none bg-white border border-[#E4E7E9] text-[14px] font-normal rounded-[6px] px-4 py-3" type="text" value="+993 "/> */}

import React, { useState } from 'react'
import { BsEye, BsEyeSlash } from 'react-icons/bs'
import { useTranslation } from 'react-i18next'
import type { InputProp } from '../types/Header'

function Input(props: InputProp) {
  const [focus, setFocus] = useState(props.defaultValue || props.value || props.type==="date" ? true : false)
  const [validate, setValidate] = useState(true)
  const [visible, setVisible] = useState(false)
  const {t} = useTranslation()

  const checkValidate = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (props.regex) setValidate(props.regex.test(e.target.value))
    if (!e.target.value) setValidate(true)
  }
  return (

      <div className={'border text-[14px]  px-4 py-3 border-[#E4E7E9] rounded-md flex items-center transition-all '}>
        <label htmlFor={props.name}>{props.defaultValue}</label>
        <input
        //   onBlur={() => !props.defaultValue && !props.value && setFocus(false)}
          className={'w-full outline-none bg-white  font-normal   [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none'}
          id={props.name}
          value={props.value}
            onChange={(e) => { props.onChange(e) }}
          name={props.name}
          type={props.type !== "password" ? props.type : visible ? "text" : "password"}
          autoComplete={props.type == "password" ? 'off' : "on"}
          onKeyDown={(e)=>e.key === "Enter" && props.enterFunc && props.enterFunc()}
        />

        {
          props.type === "password" &&
          <button className='mr-2 text-xl' onClick={() => setVisible(!visible)}>
            {
              visible ? <BsEye /> : <BsEyeSlash />
            }
          </button>
        }
      </div>
  )
}

export default Input