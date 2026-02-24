import ProductCard from '../../../components/ProductCard'
import { Link } from 'react-router-dom'
import { BiRightArrowAlt } from 'react-icons/bi'
import type { ProductCardProps } from '../../../types/Product'



type CategoryMainProps = {
  data:{
    id:number;
    name:string;
    products:ProductCardProps[]
  }
}

function CategoryMain({data}:CategoryMainProps) {
  return (
    <div>
        <div className='flex flex-row justify-between items-center text-black font-bold text-xl py-5'>
            {data.name}
            <Link to={'/category/'+data.id} className='flex gap-1 items-center font-semibold text-[16px] text-orange-500'>
                Hemmesi
                <BiRightArrowAlt size={25}/>       
            </Link >    
        </div>

      <div className='grid grid-cols-5 items-center gap-px'>
        {
          data.products.map((product,index)=>(
            <ProductCard key={'main-category-product-'+index} data={product}/>
          ))
        }
      </div>
    </div>
  )
}

export default CategoryMain