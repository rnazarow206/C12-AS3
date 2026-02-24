import { Link } from 'react-router-dom'
import { instagram, telegram, tiktok } from '../../assets/images'
import { SlArrowDown } from "react-icons/sl";
import Button from './Button'
import Language from './Language';
import { useTranslation } from 'react-i18next';
import CitySelect from './CitySelect';

function Top() {
  const { t } = useTranslation();

  return (
    <div className='bg-custom-blue border-b border-blue-500'>
        <div className="container mx-auto px-20 items-center justify-between">
            <div className="flex items-center text-white">
                <p className='py-2.5 text-xs'>{t('welcome')}</p>

                <div className="flex gap-2 ml-auto text-sm ">
                    <div className='py-2 px-4'>{t('days')} 9:00-19:00</div>
                    <Link to={'become-vendor'} className='py-2 px-4 border-x border-blue-500'>{t('seller')}</Link>
                    <div className='flex py-2 px-2'>
                      <p className=''>{t('social_relation')}: </p>
                      <a href="" className='pt-1 pl-2'><img src={tiktok} alt="" /></a>
                      <a href="" className='pt-1 px-2'><img src={instagram} alt="" /></a>
                      <a href="" className='pt-1 pr-2'><img src={telegram} alt="" /></a>
                    </div>
                    <CitySelect/>
                    <Language/>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Top