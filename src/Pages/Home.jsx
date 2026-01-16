import Banner from "../Componets/Banner"
import OurFeatures from "../Componets/OurFeatures"
import Call from "../Componets/Call"
import ProductList from "../Componets/ProductList"
function Home()
{
    const header_text="We Bake With Love "
    return(
        <div>
            <Banner header_text={header_text}/>
            <OurFeatures/>
            <Call/>
            <ProductList/>
        </div>
    )
}
export default Home