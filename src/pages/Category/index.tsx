import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
// import categories from "../../data/category.json"
import type { CategoryType } from '../../types/Category';
import type { categoryBrandType } from '../../api/brands';
import ProductCard from '../../components/ProductCard';
import { useGetAllBrands } from '../../query/brands';
import { useGetAllProducts } from '../../query/products';
import { useGetAllCategories } from '../../query/categories';
import Sidebar from './components/Sidebar';
import Select from './components/Select';
import BreadCrumb from '../../components/BreadCrumb';


function Index() {
  const cities:string[] = ["Hemme şäherler", "Aşgabat", "Änew", "Mary", "Balkanabat", "Daşoguz", "Türkmenabat"];
  const tertip:string[] = ["Tertip", "Arzandan-Gymmata", "Gymmatdan-Arzana", "A-Z", "Z-A"];
  
  const {id} = useParams()
  const [category,setCategory] = useState<CategoryType | undefined>(undefined)
  const [links, setLinks] = useState<{ title: string, link: string }[]>([])

  const [data,setData] = useState<{order:string,brands:string[]}>({
    order:"",
    brands:[]
  })
  
  const brands = useGetAllBrands(id)
  const products = useGetAllProducts(id,data.order,data.brands)
  const categories = useGetAllCategories()

  
  const selectBrands = (data: categoryBrandType[] | undefined) => {
    if (!data) return []
    const collectBrands = []
    for (let i = 0; i < data.length; i++) {
      for (let j = 0; j < data[i].brands.length; j++) {
        collectBrands.push(data[i].brands[j])
      }
    }
    return collectBrands
  }
  
  useEffect(() => {
    const findCategoryAndParents = ( categories: CategoryType[], id: number, path: CategoryType[] = [] ): CategoryType[] | undefined => {
      for (const category of categories) {
        const currentPath = [...path, category];
        if (category.id == id) {
          return currentPath;
        }

        if (category.subcategories) {
          const foundPath = findCategoryAndParents(category.subcategories, id, currentPath);
          if (foundPath) {
            return foundPath;
          }
        }
      }
      return undefined;
    };

    if (categories.data) {
      const resultPath = findCategoryAndParents(categories.data, Number(id));
      if (resultPath) {
        const target = resultPath[resultPath.length - 1];

        setCategory(target);
        const parentLinks = []
        for( const parent of resultPath){
          parentLinks.push({title:parent.name,link:"/category/"+parent.id})
        }
        setLinks(parentLinks)
      }
    }
  }, [id, categories.data]);


  return (
    <div className='container mx-auto px-20'>
      {links.length > 1 && <BreadCrumb links={links} />}
      <h1 className='text-xl font-bold'>{category?.name}</h1>
      <div className='text-gray-500 mb-3'>Jemi: <span className='font-medium'>{products.data?.length}</span> haryt</div>
      <div className=" mt-3 flex flex-row gap-5">
        <Sidebar categories={category} brands={selectBrands(brands.data)} data={data} setData={setData}/>

        <div className="flex flex-col">
          <div className="flex flex-row gap-3">
            <Select data={tertip}/>
            <Select data={cities}/>
          </div>
          <div className='w-full grid grid-cols-4 gap-3 h-fit my-5'>
            {
              products.data && products.data.map((product)=>(
                <ProductCard key={"category-page-products-"+product.id} data={product}/>
              )) 
            }
          </div>
        </div>
      </div>
    </div>
  )
}

export default Index