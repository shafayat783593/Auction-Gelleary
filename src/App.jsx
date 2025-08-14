import React, { useState } from 'react'
import Gallerys from './components/Gallerys'
import banner from "./images/Banner-min.jpg"

import { ToastContainer } from 'react-toastify';
import Footer from './Footer';
function App() {

  const [gelleryData, setgelleryData] = useState([])
  
  const handelData = (silgleGallery) => {

  
    setgelleryData(silgleGallery)
  }
  return (
    <div>

      <div className="navbar bg-[#FFFFFF]  flex justify-around">
        <div >

          <h1 className='text-2xl font-bold  text-[#003EA4]'>Auction <span className='text-[#FFD337]'>Gallery</span></h1>
        </div>

        <div className=" flex">
          <ul className='flex gap-6 text-xl '>

            <li className='cursor-pointer'>Home</li>
            <li className='cursor-pointer'>Auctions</li>
            <li className='cursor-pointer'>Categories</li>
            <li className='cursor-pointer'>How to works</li>

          </ul>

        </div>

        <div className=' flex justify-center gap-3.5' >
          <button className="btn btn-ghost btn-circle">
            <div className="indicator">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /> </svg>
              <span className="badge badge-xs badge-primary indicator-item">{gelleryData.length} </span>
            </div>
          </button>


          <div className="w-10 rounded-full">
            <img className='rounded-full'
              alt="Tailwind CSS Navbar component"
              src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" />
          </div>
        </div>

      </div>
      <div className="bg-cover bg-center h-[730px] text-white flex items-center justify-start mb-14 "
        style={{ backgroundImage: `url(${banner})` }} >
        <div className=''>
          <h1 className='text-5xl ml-32 font-semibold'>Bid on Unique Items from <br /> Around the World</h1>
          <h3 className='text-2xl ml-32 text-gray-300 mt-5'>Discover rare collectibles, luxury goods, and vintage treasures <br /> in our curated auctions</h3>
          <button className='btn ml-32 mt-4 rounded-4xl tex-3xl bg-white text-black'>Explore Auctions</button>
        </div>
        <ToastContainer />
      </div>

      <Gallerys handelData={handelData} />

      <Footer />

    </div>


  )
}

export default App
