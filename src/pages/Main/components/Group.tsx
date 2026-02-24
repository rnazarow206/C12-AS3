import ProductsGroupCard from './ProductsGroupCard'
import { Swiper, SwiperSlide } from "swiper/react"
import { Thumbs, Scrollbar, Mousewheel } from "swiper/modules"

import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'
import 'swiper/css/thumbs'
import 'swiper/css/scrollbar'
import 'swiper/css/free-mode'

function Group() {
  return (
    <div className='flex flex-col text-center gap-7 my-15'>
        <div className='text-2xl font-semibold'>Hemme toplumlar</div>
        <div>
            <Swiper
                modules={[Thumbs, Scrollbar, Mousewheel]} 
                direction="horizontal"
                slidesPerView={6}
                spaceBetween={2}
                mousewheel={true}
                className="h-full"
                freeMode
            >
            {[...Array(15)].map((_, i) => (
                <SwiperSlide key={i} className="overflow-hidden">
                    <ProductsGroupCard/>
                </SwiperSlide>
            ))}
            </Swiper>
        </div>
    </div>
  )
}

export default Group