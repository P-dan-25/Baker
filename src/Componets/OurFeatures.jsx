import { VscWorkspaceTrusted } from "react-icons/vsc";
import { FaUser } from "react-icons/fa";
import { FaBreadSlice } from "react-icons/fa6";
import { SlBasket } from "react-icons/sl";
function OurFeatures()
{
    return(
        <div className="container mt-5">
            <div className="row gy-5">
                <div className="col-lg-3">
                    <div className="card-features">
                        <VscWorkspaceTrusted className="icon-features"/>
                        <h6>60+</h6>
                        <p>Years Experience</p>
                    </div>
                </div>
                <div className="col-lg-3">
                    <div className="card-features">
                        <FaUser className="icon-features"/>
                        <h6>50+</h6>
                        <p>Skillled Professionals</p>
                    </div>
                </div>
                <div className="col-lg-3">
                    <div className="card-features">
                        <FaBreadSlice className="icon-features"/>
                        <h6>100+</h6>
                        <p>Total Products</p>
                    </div>
                </div>
                <div className="col-lg-3">
                    <div className="card-features">
                        <SlBasket className="icon-features"/>
                        <h6>1000+</h6>
                        <p>Order EveryDay</p>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default OurFeatures