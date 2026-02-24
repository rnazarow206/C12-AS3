import React, { useEffect, useState } from 'react';
import { useUserStore } from '../../../../store/user'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import { 
  LuLayoutDashboard, LuHistory, LuClipboardList, 
  LuWallet, LuStar, LuBell, LuMapPin, LuSettings, LuLogOut 
} from "react-icons/lu";


const ProfileSidebar = () => {
  const [open, setOpen] = useState<boolean>(false)
  const {setToken, setUser} = useUserStore(state => state)
  const navigate = useNavigate()
  const Logout = () => {
    localStorage.removeItem('user')
    localStorage.removeItem('token')
    navigate('/')
    setToken('')
    setUser(null)
  }
  interface MenuItem {
    id: number;
    path: string;
    label: string;
    icon: React.ElementType;
    color?: string;
    active?: boolean;
  }
  
  const menuItems: MenuItem[] = [
    {id:1, path: '', label: 'Панель управления', icon: LuLayoutDashboard, active: true },
    {id:2, path: '/history', label: 'История заказов', icon: LuHistory },
    {id:3, path: '/global-requests', label: 'Gerekli Global заявки', icon: LuClipboardList },
    {id:4, path: '/installments', label: 'Заявки на рассрочку', icon: LuWallet },
    {id:5, path: '/reviews', label: 'Оценка товаров', icon: LuStar },
    {id:6, path: '/notifications', label: 'Уведомления', icon: LuBell },
    {id:7, path: '/address', label: 'Адреса доставки', icon: LuMapPin },
    {id:8, path: '/settings', label: 'Настройки', icon: LuSettings },
  ];


  return (
    <div className="w-60 bg-white border border-gray-200 rounded-sm overflow-hidden">
      <nav className="flex flex-col py-3">
        {menuItems.map((item) => (
          <NavLink
            key={item.label}
            to={`/profile${item.path}`}
            end={item.active}
            className={({ isActive }) => `
              flex items-center gap-2 px-6 py-3 text-left transition-colors
              ${isActive ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-50'}
            `}
          >
            {({ isActive }) => (
              <>
                <item.icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-gray-400'}`} />
                <span className="text-sm font-medium">{item.label}</span>
              </>
            )}
          </NavLink>
        ))}

        <button onClick={() => Logout()} className="flex items-center gap-2 px-6 py-3 text-left text-red-500 hover:bg-red-50 transition-colors">
          <LuLogOut className="w-4 h-4" />
          <span className="text-sm">Выход</span>
        </button>
      </nav>
    </div>
  );
};

export default ProfileSidebar;