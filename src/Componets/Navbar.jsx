import { NavLink, useNavigate } from "react-router-dom"
// import { GiCupcake } from "react-icons/gi";
// import { SiCakephp } from "react-icons/si";
import { GiCakeSlice } from "react-icons/gi";
function Navbar(){
    const navigate=useNavigate()
    return(
        <div>
            <nav className="navbar navbar-expand-lg bg-body-tertiary" data-bs-theme="dark">
                <div className="container-fluid">
                    {/* <GiCupcake className="icon-nav"/> */}
                    {/* <SiCakephp className="icon-nav"/> */}
                    <GiCakeSlice className="icon-nav"/>
                <NavLink className = "navbar-brand" to ="/"> BAKER </NavLink>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
                    <div className="navbar-nav ms-auto">
                    <NavLink className="nav-link" to="/">Home </NavLink>
                    <NavLink className="nav-link" to="/About">About</NavLink>
                    <NavLink className="nav-link" to="/product">Product</NavLink>
                    <NavLink className="nav-link" to="/Service">Service</NavLink>
                    <NavLink className="nav-link" to="/Contact">Contact</NavLink>
                    {/* <NavLink className="nav-link" to="/Cart">Cart</NavLink> */}
                    </div>
                    <button onClick={()=>navigate("/Cart")} className='btn btn-primary'>Cart</button>
                </div>
                </div>
            </nav>
        </div>
    )
}
export default Navbar