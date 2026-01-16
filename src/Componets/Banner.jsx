import { NavLink } from "react-router-dom"
function Banner({header_text})
{
    return(
        <div  className="Banner">
            <div className="Banner-text">
                <h1>{header_text}</h1>
                <p>"Where Every Bite Tells a Sweet Story."</p>
            <div>
                <NavLink to="/product" className="btn-order">Order Now</NavLink>
            </div>
           </div> 
        </div>

    )
}
export default Banner 