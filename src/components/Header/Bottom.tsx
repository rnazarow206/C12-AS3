import Button from './Button'
import { AiOutlineShop } from "react-icons/ai";
import { GoPencil } from "react-icons/go";
import { LuHeadset } from "react-icons/lu";
import { LuPhoneCall } from "react-icons/lu";
import { SlQuestion } from "react-icons/sl";
import Category from './Category';
import BottomButton from './BottomButton';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate } from 'react-router-dom';

function Bottom() {
    const navigate = useNavigate();
    const {pathname} = useLocation();
    const { t } = useTranslation(); 
  return (
    <div className='bg-white border-b-2 border-gray-300 sticky top-10 z-100'>
        <div className="container mx-auto px-20 items-center justify-between ">
             <div className="flex items-center justify-between gap-10 py-2">
                <div className='flex gap-2.5'>
                    <Category/>
                    <BottomButton action={()=>navigate('gerikli-global')} active={pathname === "/gerikli-global"}  title={"Gerekli Global"}/>
                    <BottomButton action={()=>navigate('info')} active={pathname === "/info"}  title={t('information')}/>
                </div>
                <div> 
                    <Button action={()=>navigate('shops')} active={pathname === "/shops"} className='w-max text-sm py-2 pr-3 ' title={t('shops')}>
                       <AiOutlineShop size={25} className='text-gray-500 pt-0.5'/>
                    </Button>
                    <Button action={()=>navigate('blog')} active={pathname === "/blog"} className='w-max text-sm py-2 px-3 ' title={t('blog')}>
                       <GoPencil size={25} className='text-gray-500 pt-0.5'/>
                    </Button>
                    <Button action={()=>navigate('relation')} active={pathname === "/relation"} className='w-max text-sm py-2 px-3 ' title={t('relation')}>
                       <LuHeadset size={25} className='text-gray-500 pt-0.5'/>
                    </Button>
                    <Button action={()=>navigate('questions')} active={pathname === "/questions"} className='w-max text-sm py-2 px-3' title={t('questions')}>
                       <SlQuestion size={25} className='text-gray-500 pt-0.5'/>
                    </Button>
                </div>
                <div className='flex text-gray-700'>
                    <div>
                        <LuPhoneCall size={25} className='pt-0.5 pr-1'/>
                    </div>
                    <div className='text-md'>
                        +993 12 271015
                    </div>
                </div>
             </div>
        </div>
    </div>
  )
}

export default Bottom