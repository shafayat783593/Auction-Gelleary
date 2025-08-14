import React, {  useEffect, useState } from 'react'
import Gallery from './Gallery'

function Gallerys({ handelData }) {
    const [gallerys, setgallery] = useState([])
   
   
    useEffect(() => {
        fetch("Product.json").then(res => res.json()).then(data => setgallery(data))

    }, [])
    return (
        <div>

            <Gallery gallerys={gallerys} handelData={handelData} />

        </div>
    )
}
export default Gallerys
