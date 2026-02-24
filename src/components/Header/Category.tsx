import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io"
import categories from "../../data/category.json"
import { useState } from "react"
import { Link } from "react-router-dom"
import { icons } from "../../assets/images/icons"
import { useTranslation } from "react-i18next";


function Category() {
    const [open,setOpen] = useState<boolean>(false)
    const [active, setActive] = useState(categories[0])
    const { t } = useTranslation();
  return (
    <div> 
        <button onClick={() => setOpen(!open)} className={'flex items-center gap-3 w-max font-semibold text-sm py-2 px-6 rounded-lg transition-all '+ (open ? "bg-custom-blue text-white" : "bg-gray-100")}> 
            <span>{t('categories')}</span>
            {
                open ? <span ><IoIosArrowUp size={20}/></span>  : <span>{<IoIosArrowDown size={'20px'}/>}</span> 
            }
        </button>
        
            <div 
                className={"container fixed mx-auto grid grid-cols-4 z-2 top-45 left-0  right-0 max-w-350 bg-white border border-gray-300 h-[calc(100vh-140px)] transition-opacity duration-200 " + (open ? "opacity-100 scale-100" : "opacity-0 scale-0")}>
                    <div className="overflow-auto ">
                {
                    categories.map((category, key) => {
                    const Icon = (icons as any)[category.icon]
                    return (
                        <button
                        onClick={() => setActive(category)}
                        key={"category-" + key}
                        className={"flex items-center gap-3 w-full text-left  py-3 px-4 " + (active.id == category.id ? "bg-custom-blue/10 text-custom-blue" : "")}
                        >
                        <Icon size={20} className="" />
                        {category.name}
                        </button>
                    )
                    })
                }
                </div>

                <div className="col-span-3 border-l py-5 px-5 border-gray-300">
                <Link to={"category/" + active.id} onClick={()=>setOpen(false)} className="font-semibold text-xl hover:text-custom-blue">{active.name}</Link>
                <div className="grid grid-cols-2 gap-3 mt-5">
                    {
                    active.subcategories.map((sub, index) => (
                        <div key={'subcategory-' + index}>
                        <Link onClick={()=>setOpen(false)} className={"block hover:text-custom-blue text-md font-semibold"+(active.id == sub.id ? "bg-custom-blue/10 text-custom-blue" : "")} to={"category/" + sub.id}>{sub.name}</Link>

                        <div className="my-2 mt-2">
                            {
                            sub.subcategories && sub.subcategories.map((subsub, index2) => (
                                <Link onClick={()=>setOpen(false)} key={"subsubcategory-" + index2} to={"category/" + subsub.id} className="block hover:text-custom-blue text-sm">{subsub.name}</Link>
                            ))
                            }
                        </div>
                        </div>
                    ))
                    }
                </div>
            </div>
        </div>
    </div>
  )
}

export default Category