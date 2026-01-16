import Banner from "../Componets/Banner"
import ContactForm from "../Componets/ContactForm"

function Contact()
{
    const header_text ="Contact Us"
    return(
        <div>
            <Banner header_text={header_text}/>
            <ContactForm/>
        </div>
    )
}
export default Contact