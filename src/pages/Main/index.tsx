import Banner from "./components/Banner"
import Feature from "./components/Feature"
import { feature1,feature2, feature3, feature4  } from "../../assets/images"
import categoryProducts from "../../data/categoryWithProduct.json"
import CategoryMain from "./components/CategoryMain"
import UserOrder from "./components/UserOrder"
import Group from "./components/Group"
import Sidebar from "../Category/components/Sidebar"



function Main() {
  return (
    <>
      <div className="container mx-auto px-20 mt-6">
        <Banner />
        <div className="w-full my-5 px-15 py-5 rounded-md border border-gray-200 flex items-center justify-between">
          <Feature title="Çalt eltmek hyzmaty" subtitle="24 sagatda eltmek">
            <div><img src={feature1} alt="" /></div>
          </Feature>
          <Feature title="24 sagatda yzyna gaýtarmak" subtitle="Pul gaýtarmak 100% kepillik">
            <div><img src={feature2} alt="" /></div>
          </Feature>
          <Feature title="Goragly tölegler" subtitle="Goragly pul geçirimleri">
            <div><img src={feature3} alt="" /></div>
          </Feature>
          <Feature title="Dostlukly goldaw" subtitle="Göni aragatnaşyk">
            <div><img src={feature4} alt="" /></div>
          </Feature>
        </div>
        {
          categoryProducts.map((category,index)=>(
            <CategoryMain key={"main-category-"+index} data={category}/>
          ))
        }
        <Group/>
    </div>
    <UserOrder/>
    </>
  )
}

export default Main