import { FiFolderPlus } from 'react-icons/fi'
import { IoIosArrowRoundForward } from 'react-icons/io'
import Input from '../../../components/Input'

function UserOrder() {
  return (
    <div className='bg-gray-100 border border-gray-200'>
        <div className='flex flex-row justify-between container mx-auto px-20 py-18 mt-10'>
            <div className='flex flex-col gap-1.5 w-135'>
                <div className='text-[64px] font-semibold'>Gerekli harydy tapmadyňyzmy?</div>
                <div className='text-[36px] text-custom-blue font-semibold'>Näme gözleýändigiňizi ýazyň — biz size tapyp bereris</div>
                <div className='text-[17px]'>Islegiňiz boýunça teklip tapan badymyza, biz siziň bilen habarlaşarys.</div>
            </div>
            <div className="bg-white">
                <div className='flex flex-col gap-1.5 w-115 p-4'>
                    <div className='flex flex-col'>
                        <div className='text-[14px] mb-4'>Telefon Belgisi</div>
                        {/* <Input key={3} name="phone" label="phone" type="number" defaultValue="+993"/> */}
                    </div>

                    <div className="w-full flex flex-col mb-4">
                        <p className="text-[14px] font-normal mb-4">Näme gözleýändigiňizi ýazyň</p>
                        <textarea className="w-full outline-none bg-white border border-[#E4E7E9] rounded-[6px] px-4 py-3 max-h-[150px] min-h-[96px] text-[14px] font-normal" placeholder="Mysal üçin: maňa Xiaomi 17 Pro Max gerek" maxLength={300}></textarea>
                        <p className="text-right text-[12px] text-gray-400 mt-1">0/300</p>
                    </div>

                    <div className="w-full flex flex-col items-baseline justify-start gap-4">
                        <p className="text-[14px] font-normal text-left w-full">Faýlyň suraty</p>
                        <div className="w-full flex flex-col gap-2">
                            <p className="text-[#77878F] text-[12px] font-normal">Üns beriň: diňe JPEG we PNG görnüşindäki faýllar kabul edilýär</p>
                            <input id="file-upload"  className="hidden " type="file"/>
                                <label htmlFor="file-upload" className="w-full bg-custom-blue rounded-[6px] text-base xs:font-semibold md:font-bold outline-none text-white flex items-center justify-center gap-3 py-3 cursor-pointer">
                                    Faýl saýlaň
                                    <FiFolderPlus />
                                </label>
                        </div>
                    </div>
                    <div className="w-full mt-2">
                        <button type="submit" className="w-full flex items-center justify-center gap-3 py-3 border border-custom-blue rounded-[6px] text-custom-blue text-base xs:font-semibold md:font-bold">Sargyt goýmak<IoIosArrowRoundForward className='w-[24px] h-[24px]'/></button>
                    </div>
                </div>
            </div>
        </div>  
    </div>
  )
}

export default UserOrder