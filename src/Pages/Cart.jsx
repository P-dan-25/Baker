import { useContext } from "react"
import { StoreContext } from "../context/StoreContext"
import { MdDeleteOutline } from "react-icons/md";
import { FaIndianRupeeSign } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
function Cart()
{
    const{ product_list,cartitems,removeFromCart,getTotalCartAmount }=useContext(StoreContext)
    const navigate =useNavigate()
    return(
        <div className="container mt-5">
            <table className="table table-dark">
                <thead>
                    <tr>
                        <th>Product</th>
                        <th>Title</th>
                        <th>Price</th>
                        <th>Quantity</th>
                        <th>Amount</th>
                        <th>Remove</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        product_list.map((product)=>{
                            if(cartitems[product._id]>0){
                                return(
                                    <tr key={product._id}>
                                        <td><img src={product.image} alt="" className="image-cart"/></td>
                                        <td>{product.name}</td>
                                        <td>{product.price}</td>
                                        <td>{cartitems[product._id]}</td>
                                        <td>{product.price*cartitems[product._id]}</td>
                                        <td><MdDeleteOutline onClick={()=>removeFromCart(product._id)} className="cart-icon-delete"/></td>
                                    </tr>
                                )
                            }
                        })
                    }
                </tbody>
            </table>
            <p>Cart Total Amount:<FaIndianRupeeSign className="text-success"/><span className="fw-bold">{getTotalCartAmount()}</span></p>
            <div className="container">
                <div className="mt-3"><button className="btn btn-dark" onClick={()=>navigate('/order')}>Proceed To Checkout</button></div>
            </div>

        </div>
    )
}
export default Cart