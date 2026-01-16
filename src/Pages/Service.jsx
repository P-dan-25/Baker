import Banner from "../Componets/Banner"
import OurFeatures from "../Componets/OurFeatures"
import OurService from "../Componets/OurService"

function Service()
{
    const header_text="Services"
    return(
        <div>
            <Banner header_text={header_text}/>
            <OurFeatures/>
            <OurService/>
        </div>
    )
}
export default Service