import AboutUs from "../Componets/AboutUs"
import Banner from "../Componets/Banner"
import OurTeam from "../Componets/OurTeam"

function About()
{
    const header_text="About US"
    return(
        <div>
        <Banner header_text={header_text}/>
        <AboutUs/>
        <OurTeam/>
        </div>
    )
}
export default About