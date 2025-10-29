import React from 'react'
import { Outlet } from 'react-router-dom'
import Header from '../components/Header/Header'
import Footer from '../components/Footer/Footer'
import DetailFilm from '../components/DetailFilm'


const Layout = () => {
  return (
    <div className='container mx-auto pt-20 relative '>
      <Header />
        <Outlet/>
        {/* <DetailFilm/> */}
      <Footer/>
    </div>
  )
}

export default Layout