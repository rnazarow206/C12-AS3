import qrcode from '../assets/images/footer/qrcode.svg'
import playmarket from '../assets/images/footer/play-market.svg'
import apple from '../assets/images/footer/apple.svg'
import { logo } from '../assets/images'
import { Link } from 'react-router-dom'
import FooterButton from './FooterButton'

function Footer() {
  return (
    <>
      <div className="border-y border-gray-800 bg-black/95">
        <div className="container mx-auto px-46 py-15">
          <div className='px-11 flex justify-between items-center'>
            
            <div className='mt-2'>
              <img src={qrcode} alt="" className='w-full h-full' />
            </div>
            
            <div className='text-gray-500 font-normal text-xs flex flex-col gap-5 '>
              <div>
                <img className='pb-5' src={logo} alt="" />
              </div>
              <div className='flex flex-col gap-1.5'>
                <div>Müşderi goldawlary</div>
                <div className='text-sm text-white'>+993 12 271015</div>
                <div>Aşgabat şäheri 1 k/e-ça 1950 (Mylly <br /> Täçmyradow) köçesi 5/1 jayy 0 gat</div>
                <div className='text-white'>info@gereklitm.com</div>
              </div>
            </div>
            
            <div className='flex flex-col gap-4.5'>
              <div className='text-white font-semibold text-sm'>
                Salgylanmalar
              </div>
              <div className='text-gray-400 flex flex-col gap-3 text-xs'>
                <Link to={'$'} className='block hover:text-blue-500 transition-colors duration-150'>Baş sahypa</Link>
                <Link to={'$'} className='block hover:text-blue-500 transition-colors duration-150'>Sebet</Link>
                <Link to={'$'} className='block hover:text-blue-500 transition-colors duration-150'>Halananlar</Link>
                <Link to={'$'} className='block hover:text-blue-500 transition-colors duration-150'>Gerekli Global</Link>
                <Link to={'$'} className='block hover:text-blue-500 transition-colors duration-150'>Habarlaşmak üçin</Link>
                <Link to={'$'} className='block hover:text-blue-500 transition-colors duration-150'>Biz barada</Link>
              </div>
            </div>
            
            <div className='flex flex-col items-start gap-5 text-white'>
              <div className='font-semibold '>
                Mobile goşundylar
              </div>
              <div className='flex flex-col gap-3 items-center'>
                  <FooterButton title='Google Play'>
                    <img src={playmarket} alt="" className='w-full h-full' />
                  </FooterButton>
                  <FooterButton title='App Store'>
                    <img src={apple} alt="" className='w-full h-full' />
                  </FooterButton>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className='bg-black/95 text-center'>
        <div className='text-white text-sm container mx-auto px-3 py-6 '>
          Gerekli Önüm HJ © 2025. Ähli hukuklar goragly
        </div>
      </div>
    </>
  )
}

export default Footer