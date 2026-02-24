import { useState } from "react"
import { useTranslation } from "react-i18next"
import { SlArrowDown } from "react-icons/sl"

function CitySelect() {
  const [open,setOpen] = useState(false)
  const [selected,setSelected] = useState<Region>('asgabat')
  const {t} = useTranslation()

  type Region = string

  const regions: Region[] = [
    'asgabat', 'lebap', 'balkan', 'mary', 
    'ahal', 'arkadag', 'dasoguz'
  ];

  return (
    <>
      <button onClick={() => setOpen(!open)} className={'flex items-center gap-2 text-sm py-2 px-4 border-x border-blue-500'}>
        {t(selected)}
        <SlArrowDown size={'10px'}/>
      </button>

      <div
        onClick={() => setOpen(false)}
        className={`fixed z-200 inset-0 bg-black/20 backdrop-blur-sm transition-all
          ${open ? "opacity-100 visible" : "opacity-0 invisible"}
        `}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-125 max-w-[90%]
            ${open ? "scale-100" : "scale-0"}
          `}
        >
          <div className="fixed inset-0 flex items-center justify-between text-center ">
            <div className="bg-white text-black  font-semibold rounded p-10 transition-all">
                
              <div className="text-[25px] items-center pb-6">{t('titleSelect')}</div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {regions.map((region) => (
                  <button
                    key={region}
                    onClick={() => setSelected(region)}
                    className={`
                      py-2 px-auto w-25 rounded-lg text-md font-medium transition-all duration-200 text-center
                      ${selected === region 
                        ? 'bg-blue-600 text-white shadow-lg scale-105' 
                        : 'bg-gray-100 text-gray-900 hover:bg-gray-200'}
                    `}
                  >{t(region)}</button>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>

    </>
  )
}

export default CitySelect