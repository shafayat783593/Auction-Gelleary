import React from 'react'
import { FaHeart } from "react-icons/fa"
import { IoCloseSharp } from "react-icons/io5";
function Favorite({ silgleGallery, removeItem }) {
    const initialValue = 0
    const totalBids = silgleGallery.reduce((count, item) => count + item.currentBidPrice, initialValue);
    return (
        <>
            <div className="card bg-[#FFFFFF]  shadow-sm">
                <div className='py-2 border-b border-[#DCE5F3]'>
                    <h2 className='text-3xl text-[#0E2954] text-center flex justify-center items-center gap-2'><FaHeart className='text-center' /> Favourite teems</h2>
                </div>
                {silgleGallery.length > 0 ? (
                    silgleGallery.map((item) => (

                        <div key={item.id} className='flex w-96 items-center justify-between gap-3 p-4 border-b border-gray-200 '>
                            <div >

                                <img src={item.image} className='w-16 h-16 object-cover rounded-lg' />
                                <div className='text-left'>
                                    <h4 className='text-2xl font-semibold text-[#0E2954] '>{item.title}</h4>
                                    <div className='flex gap-7'>
                                        <p className=' text-gray-600 text-xl'>${item.currentBidPrice}</p>
                                        <p className='text-xl text-gray-600 font-semibold  '>Bids: {item.bidsCount}</p>
                                    </div>
                                </div>
                            </div>
                            <button className='text-right' onClick={() => removeItem(item.id)}>
                                <IoCloseSharp className='text-3xl cursor-pointer start-right hover:text-red-400' />
                            </button>

                        </div>

                    ))
                ) : (
                    <div className='text-center border-b border-gray-400  py-10'>
                        <h3 className='tex-md font-medium'>No favorites yet</h3>
                        <p>Click the heart icon on any item to add it to your favorites</p>
                    </div>
                )}
                <div className='flex justify-around py-6'>
                    <h3 className='tex-md font-medium'>Total bids Amount</h3>
                    <h4 className='text-2xl font-bold'>${totalBids}</h4>
                </div>


            </div>

        </>
    )
}

export default Favorite
