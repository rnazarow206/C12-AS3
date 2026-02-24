import { Link } from "react-router-dom";
import type { brandType } from "../../../api/brands";
import type { CategoryType } from "../../../types/Category";

type SidebarPropsType = {
  categories?: CategoryType | undefined,
  brands?: brandType[],
  data: { order: string, brands: string[] },
  setData: (data: { order: string, brands: string[] }) => void
}

function Sidebar({ categories, brands, data, setData }: SidebarPropsType) {
  
  const checkBrand = (brand: brandType) => {
    const finded = data.brands.find((el) => el == brand.id)
    if (finded) {
      const filtered = data.brands.filter((el) => el != finded)
      setData({ ...data, brands: filtered })
    } else {
      setData({ ...data, brands: [...data.brands, brand.id] })
    }
  }

  return (
    <div className="w-[300px] p-4 bg-white text-[#020202]">
      <div className="flex justify-between items-center pb-4 mb-3 border-b border-gray-100">
        <h2 className="text-xs font-bold">Filter</h2>
        <button className="text-[#0066FF] text-xs font-medium hover:opacity-80">
          Arassala
        </button>
      </div>

      <div className="flex justify-between items-center transition my-3">
        <span className="text-sm font-semibold">Onlaýn töleg</span>
        <label className="relative inline-flex items-center cursor-pointer">
          <input type="checkbox" className="sr-only peer" />
          <div className="w-12 h-7 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-[#0066FF] "></div>
        </label>
      </div>
      
      {
        categories?.subcategories &&
        <details className="group py-3 transition">
          <summary className="flex justify-between items-center font-semibold text-sm cursor-pointer list-none">
            Başga kategoriýallar
            <span className="transition-transform group-open:rotate-180">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
            </span>
          </summary>
          <div className='mt-2 text-gray-500 text-xs flex flex-col'>
              {
                categories.subcategories.map((category, index) => (
                  <Link className='inline-block w-fit hover:text-custom-orange' key={'subcategory-' + index} to={'/category/' + category.id}>
                    {category.name}
                  </Link>
                ))
              }
          </div>
        </details>
      }


      <details className="group  py-4 transition" open>
        <summary className="flex justify-between items-center font-semibold text-sm cursor-pointer list-none">
          Bahasy
          <span className="transition-transform group-open:rotate-180">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
          </span>
        </summary>
        <div className="mt-4 flex gap-3 transition text-center">
          <input 
            type="text" 
            placeholder="Başlangyç:" 
            className="w-full h-12 px-4 text-sm items-center border border-gray-200 focus:bg-gray-100/50 rounded-xl focus:ring-0 outline-none placeholder:text-gray-400" 
          />
          <input 
            type="text" 
            placeholder="Ýokary:" 
            className="w-full h-12 px-4 text-sm items-center border border-gray-200 focus:bg-gray-100/50 rounded-xl focus:ring-0 outline-none placeholder:text-gray-400" 
          />
        </div>
      </details>


      {
        brands && brands.length > 0 &&
          <details className="group  py-4 transition">
            <summary className="flex justify-between items-center font-semibold text-sm cursor-pointer list-none">
              Brandlar
              <span className="transition-transform group-open:rotate-180">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
              </span>
            </summary>
            <div className='flex flex-col h-41 overflow-auto'>
              {brands.map((brand) => {
                  return (
                    <button onClick={() => checkBrand(brand)} key={"category-brand-" + brand.id} className='w-full text-left text-gray-700 flex items-center'>
                      <span className='inline-block h-4 w-4 text-custom-orange mr-2'>
                        {
                          data.brands.find((el) => el == brand.id) ?
                            <svg className='h-full w-full' viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg"><g clipPath="url(#clip0_1_2)"><rect width="17" height="17" rx="4" fill="currentColor" className="text-gray-100"></rect><path d="M13 3L7.99999 13L4 8.55559" stroke="currentColor" className="text-accent-500" strokeWidth="2.5"></path></g><defs><clipPath id="clip0_1_2"><rect width="17" height="17" fill="white"></rect></clipPath></defs></svg>
                            :
                            <svg className='h-full w-full' viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <g clipPath="url(#clip0_1_2)">
                                <rect width="17" height="17" rx="4" fill="currentColor" className="text-gray-100"></rect>
                              </g>
                            </svg>
                        }
                      </span>
                      <span>{brand.name}</span>
                    </button>
                  )
              }
              )}
            </div>
          </details>
      }

      {/* Кнопка */}
      <button className="w-full mt-8 bg-[#0066FF] text-white py-3 rounded-2xl font-bold text-sm active:scale-[0.98] transition-transform">
        Ýerine ýetirmek
      </button>
    </div>
  );
}

export default Sidebar