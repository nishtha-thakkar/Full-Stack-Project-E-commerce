import React from 'react'
import Navbar from './Navbar'
import { Outlet } from 'react-router-dom'
import Footer from './Footer'



const MainLayout = () => {
  return (
    <div>

        <Navbar/>

        {/* {dynamic page content} */}
 <main>
    <Outlet />  

    {/* oulet - home/product / cart/profile - je page upen hse te ahi dekhase */}
 </main>
 <Footer/>



    </div>
  )
}

export default MainLayout