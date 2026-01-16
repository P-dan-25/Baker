import { useContext } from "react";
import { FaIndianRupeeSign } from "react-icons/fa6";
import { StoreContext } from "../context/StoreContext";
function Order()
{
    const{getTotalCartAmount}=useContext(StoreContext)
    return(
        <div className="container mt-5"> 
        <div className="row">
            <div className="col-lg-6">
                <p className="my-2 fw-bold">Delivery Infomation</p>
                <form>
                    <div className="my-3">
                        <input type="text" placeholder="Frist Name" className="from-control"/>
                    </div>
                    <div className="my-3">
                        <input type="text" placeholder="Last Name"  className="from-control"/>
                    </div>
                    <div className="my-3">
                        <input type="text" placeholder="Email" className="from-control"/>
                    </div>
                    <div className="my-3">
                        <input type="text" placeholder="City" className="from-control"/>
                    </div>
                    <div className="my-3">
                        <input type="text" placeholder="State" className="from-control"/>
                    </div>
                    <div className="my-3">
                        <input type="text" placeholder="Zip Code" className="from-control"/>
                    </div>
                    <div className="my-3">
                        <input type="text" placeholder="Country" className="from-control"/>
                    </div>
                    <div className="my-3">
                        <input type="text" placeholder="Phone" className="from-control"/>
                    </div>
                </form>

            </div>
            <div className="col-lg-6">
                <div className="mt-5">
                    <p>Payment:<FaIndianRupeeSign className="text-success"/><span className="fw-bold">{getTotalCartAmount()}
                        </span></p>
                </div>
                <div className="mt-3">
                    <button className="btn btn-dark">Proceed to Payment</button>
                </div>
            </div>
        </div>
        </div>
    )
}
export default Order