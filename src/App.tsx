import { Route, Routes } from "react-router-dom"
import Header from "./components/Header"
import Footer from "./components/Footer"
import Main from "./pages/Main"
import Category from "./pages/Category"
import Login from "./pages/User/Login"
import Register from "./pages/User/Register"
import RegisterInfo from "./pages/User/RegisterInfo"
import ForgetPassword from "./pages/User/ForgetPassword"
import Profile from "./pages/User/Profile"
import { Toaster } from 'react-hot-toast';
import Search from "./components/Header/Search"
import GoToTop from "./components/GoToTop"
import NotFound from "./pages/NotFound"

function App() {
  

  return (
    <>
      <Header/>
      <Toaster position="bottom-right" reverseOrder={false}/>

      <Routes>
        <Route path="/" element={<Main />}/>
        <Route path="/search/:keyword" element={<Search />} />
        <Route path="/category/:id" element={<Category />}/>
        <Route path="/auth/login" element={<Login />}/>
        <Route path="/auth/register" element={<Register />}/>
        <Route path="/auth/register-info" element={<RegisterInfo/>}/>
        <Route path="/auth/forget-password" element={<ForgetPassword/>}/>
        <Route path="/profile/*" element={<Profile/>}/>
        <Route path="*" element={<NotFound />} />
      </Routes>
      
      <GoToTop />

      <Footer/>
    </>
  )
}

export default App
