import React from 'react'

function Footer() {
  return (
    <div>
      
          <div className='py-32 bg-[#FFFFFF] mt-16 flex justify-center items-center  flex-col'>

              <div >

                  <h1 className='text-2xl font-bold  text-[#003EA4]'>Auction <span className='text-[#FFD337]'>Gallery</span></h1>
              </div>
              <div className='my-4'>
                <ul className='flex gap-4 text-xl font-semibold'>
                
                <li>Bid.</li>
                <li>Win.</li>
                <li>Won.</li>
                
                </ul>
                </div>
                <div >
                  <ul className='flex gap-6 text-xl '>

                      <li>Home</li>
                      <li>Auctions</li>
                      <li>Categories</li>
                      <li>How to works</li>

                  </ul>
                </div>
              <div className='mt-2.5'>
                <p>© 2025 AuctionHub. All rights reserved.</p></div>
          </div>


    </div>
  )
}

export default Footer
