import React, { useState } from 'react'
import { FaHeart } from "react-icons/fa";
import Favorite from './Favorite';
import { toast } from 'react-toastify';

function Gallery({ gallerys, handelData }) {
    const [silgleGallery, setsilgleGallery] = useState([])

    //  Add Item to favrites..........
     const handelGellery = (gallery) => {
          const newGallery = [...silgleGallery, gallery]
          setsilgleGallery(newGallery)
          toast("Added to favorites!");
         handelData(newGallery)
      }
//  Remove Item from favrites..........
         const removeItem = (id) => {
             toast.info("Item remove from favorites!", {
              });
              const newItems = silgleGallery.filter(item => item.id !== id)
              setsilgleGallery(newItems)
          }
    return (
        <>
            <div className='flex gap-11 w-11/12 mx-auto  '>

                <div className='bg-[#FFFFFF] w-[70%] rounded-3xl '>
                    <table className='p-5 w-full '>
                        <thead className='border-b border-[#DCE5F3]'>
                            <tr>
                                <th className='text-startl py-2 pr-2 w-2/12 text-xl'> Item </th>
                                <th className='text-startl py-2 pr-2 w-1/12 text-xl'> current Bid</th>
                                <th className='text-startl py-2 pr-2 w-1/12 text-xl'> TimeLeft</th>
                                <th className='text-startl py-2 pr-2 w-1/12 text-xl'>Bid Now </th>

                            </tr>
                        </thead>
                        <tbody >
                            {gallerys.map(gallery => {

                                const isClicked = silgleGallery.find(item => item.id === gallery.id)
                             
                                return (<tr key={gallery.id} className='border-b border-[#DCE5F3] text-center'>

                                    <td className='py-5'>
                                        <div className='flex gap-2'>
                                            <img className='h-24 w-24 ml-9' src={gallery.image} alt="" />

                                            <div>
                                                <div className='font-medium text-2xl text-[#0E2954] ml-3'>{gallery.title}</div>

                                            </div>
                                        </div>

                                    </td>
                                    <td>

                                        <div className='text-[#0E2954] text-2xl font-semibold'>${gallery.currentBidPrice}</div>

                                    </td>
                                    <td>
                                        <div className=' text-[#0E2954] text-2xl font-semibold'>{gallery.timeLeft}</div>
                                    </td>
                                    <td >
                                        <div className='text-[#0E2954] flex justify-center items-center font-bold text-4xl'>

                                            <button
                                                disabled={isClicked}
                                                className={`${isClicked
                                                    ? "cursor-not-allowed text-red-500"
                                                    : "cursor-pointer text-[#0E2954] hover:text-pink-500"
                                                    }`}
                                                onClick={() => handelGellery(gallery)}
                                            >
                                                <FaHeart />
                                            </button>
                                        </div>
                                    </td>

                                </tr>

                                )
                            })}

                        </tbody>

                    </table>
                </div>

                <div >
                    <Favorite silgleGallery={silgleGallery} removeItem={removeItem} />

                </div>

            </div>
        </>
    )
}

export default Gallery
