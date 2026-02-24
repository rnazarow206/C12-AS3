import { logo, notifications, profile, tiktok, wishlist } from '../../assets/images'
import { FiShoppingCart } from "react-icons/fi";
import Search from './Search'
import { Link, useNavigate } from 'react-router-dom';
import Button from './Button';
import { useUserStore } from '../../store/user';

function Center() {
    const navigate = useNavigate();
    const { user, token } = useUserStore(state => state)



  return (
    <div className='bg-custom-blue sticky top-0 z-100'>
        <div className="container mx-auto px-20 items-center justify-between ">
            <div className="flex items-center justify-between gap-10 py-3">
                <Link to="/"><img src={logo} alt="" /></Link>
                <div className=""><Search/></div>
                <div className="flex gap-5">
                    <Button ><FiShoppingCart className='text-white' size={'26px'}/></Button>
                    <Button ><img src={wishlist} sizes={'26px'} alt="" /></Button>
                    <Button action={() => {if (!token) {navigate('/auth/login')} else {navigate('/profile')}}}><img src={profile} sizes={'26px'} alt="" /></Button>
                    <Button action={()=>navigate('/auth/login')}><img src={notifications} sizes={'26px'} alt="" /></Button>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Center