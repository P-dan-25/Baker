import { useState } from "react"
import Banner from "../Componets/Banner"
import OurCategories from "../Componets/OurCategories"
import ProductCatWise from "../Componets/ProductCatWise"

function Product()
{
    const header_text="Products"
    const [cat,setCat]=useState("All")
    return(
        <div>
            <Banner header_text={header_text}/>
            <OurCategories cat={cat} setCat={setCat}/>
            <ProductCatWise cat={cat}/>
        </div>
    )
}
export default Product