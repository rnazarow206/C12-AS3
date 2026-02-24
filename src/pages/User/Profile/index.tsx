import React from 'react'
import ProfileSidebar from './components/ProfileSidebar'
import { Navigate, Route, Routes } from 'react-router-dom'
import Dashboard from './components/Dashboard'
import History from './components/History'
import Logout from './components/Logout'
import Settings from './components/Settings'
import Addresses from './components/Addresses'
import AddressInfo from './components/Addresses/components/AddressInfo'

function index() {
  return (
    <div className='container mx-auto px-20 py-5'>
        <div className='grid grid-cols-5 gap-4'>
            <div className="col-span-1">
                <ProfileSidebar/>
            </div>
            <Routes>
              <Route index element={<Dashboard />} />
              
              <Route path="history" element={<History />} />
              <Route path="global-requests" element={<div>Global Requests</div>} />
              <Route path="installments" element={<div>Installments</div>} />
              <Route path="reviews" element={<div>Reviews</div>} />
              <Route path="notifications" element={<div>Notifications</div>} />
              <Route path="address" element={<Addresses/>} />
              <Route path="address/new-address" element={<AddressInfo/>} />
              <Route path="settings" element={<Settings/>} />
              <Route path="logout" element={<Logout />} />
            </Routes>
        </div>
    </div>
  )
}

export default index