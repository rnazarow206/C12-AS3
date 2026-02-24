import { useState } from 'react'
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io"
import { ru, tm } from '../../assets/images'
import i18n from '../../i18n';
import { useTranslation } from 'react-i18next';
import OutClick from '../OutClick';

function Language() {
    const [open,setOpen] = useState<boolean>(false)
    const { t } = useTranslation();

    const changeLang = (lang: string) => {
      i18n.changeLanguage(lang);
      localStorage.setItem("lang", lang);
    };

    return (
    <OutClick action={()=>setOpen(false)}>
        <button onClick={() => setOpen(!open)} className={'flex items-center gap-2 text-sm py-2 px-4'}> 
            <span>{t('language')}</span>
            {
                open ? <span ><IoIosArrowUp size={15}/></span> : <span>{<IoIosArrowDown size={15}/>}</span>
            }
        </button>

        <div  className={"absolute top-10 right-22 bg-white text-black py-1 px-2 rounded-2xl flex flex-col shadow transtion-all duration-200"+(open ? "opacity-100 visible" : "opacity-0 invisible")}>
            <button onClick={() => changeLang("tm")} className="flex items-center p-2 rounded "><img className="w-5 border border-gray-200 mr-2" src={tm} alt="tm" />Türkmençe</button>
            <button onClick={() => changeLang("ru")} className="flex items-center p-2 rounded  w-full"><img className="w-5 border border-gray-200 mr-2" src={ru} alt="ru" />Русский</button>
        </div>
    </OutClick>
  )
}

export default Language