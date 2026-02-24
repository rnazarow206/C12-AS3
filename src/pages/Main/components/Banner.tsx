import { useState } from "react"
import { Swiper, SwiperSlide } from "swiper/react"
import { slide1, slide10, slide2, slide3, slide4, slide5, slide6, slide7, slide8, slide9 } from "../../../assets/images"
import { Pagination, Autoplay, Thumbs, FreeMode, Scrollbar, Mousewheel } from "swiper/modules"
import type { Swiper as SwiperType } from "swiper";

import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'
import 'swiper/css/thumbs'
import 'swiper/css/scrollbar'
import 'swiper/css/free-mode'


function Banner() {
  const [thumbs, setThumbs] = useState<SwiperType | null>(null)

  return (
    <div className="grid grid-cols-5 gap-5">
      <div className="col-span-4 rounded-xl overflow-hidden relative h-130">
        <Swiper
          loop={true}
          modules={[Pagination, Autoplay, Thumbs]}
          thumbs={{ swiper: thumbs && !thumbs.destroyed ? thumbs : null }}
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000 }}
          className="
            h-full
          [&_.swiper-pagination-bullet]:bg-gray-200/70!
            [&_.swiper-pagination-bullet]:opacity-100!
            [&_.swiper-pagination-bullet]:w-2!
            [&_.swiper-pagination-bullet]:rounded-full!
            [&_.swiper-pagination-bullet]:h-2!
          
           [&_.swiper-pagination-bullet-active]:bg-custom-blue!
            [&_.swiper-pagination-bullet-active]:opacity-100!
            "

        >
          <SwiperSlide>
            <img className="w-full h-full" src={slide1} alt="" />
          </SwiperSlide>
          <SwiperSlide>
            <img className="w-full h-full" src={slide2} alt="" />
          </SwiperSlide>
          <SwiperSlide>
            <img className="w-full h-full" src={slide3} alt="" />
          </SwiperSlide>
          <SwiperSlide>
            <img className="w-full h-full" src={slide4} alt="" />
          </SwiperSlide>
          <SwiperSlide>
            <img className="w-full h-full" src={slide5} alt="" />
          </SwiperSlide>
          <SwiperSlide>
            <img className="w-full h-full" src={slide6} alt="" />
          </SwiperSlide>
          <SwiperSlide>
            <img className="w-full h-full" src={slide7} alt="" />
          </SwiperSlide>
          <SwiperSlide>
            <img className="w-full h-full" src={slide8} alt="" />
          </SwiperSlide>
          <SwiperSlide>
            <img className="w-full h-full" src={slide9} alt="" />
          </SwiperSlide>
          <SwiperSlide>
            <img className="w-full h-full" src={slide10} alt="" />
          </SwiperSlide>
        </Swiper>

      </div>
      <div className="col-span-1 h-130">
        <Swiper
          onSwiper={setThumbs}
          modules={[Thumbs, Scrollbar, Mousewheel]} 
          direction="vertical"
          slidesPerView={4}
          spaceBetween={10}
          mousewheel={true}
          
          scrollbar={{ 
            draggable: true, 
            dragSize: 100,
            hide: false   
          }}
          className="h-full
          [&_.swiper-scrollbar]:bg-transparent!
          [&_.swiper-scrollbar]:w-1!
          [&_.swiper-scrollbar]:right-0!

          [&_.swiper-scrollbar-drag]:bg-gray-300!
          [&_.swiper-scrollbar-drag]:rounded-full!
          [&_.swiper-scrollbar-drag]:cursor-default!"
          freeMode
        >
          {[slide1, slide2, slide3, slide4, slide5, slide6, slide7, slide8, slide9, slide10].map((img, idx) => (
            <SwiperSlide key={idx} className="overflow-hidden">
              <img className="w-80 h-full object-cover cursor-pointer pr-3" src={img} alt="" />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  )
}

export default Banner