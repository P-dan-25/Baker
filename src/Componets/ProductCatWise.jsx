import { useContext } from "react";
import { StoreContext } from "../context/StoreContext";
import { FaIndianRupeeSign } from "react-icons/fa6";
import { FaCartPlus } from "react-icons/fa";
import { FaRegPlusSquare } from "react-icons/fa";
import { FaRegMinusSquare } from "react-icons/fa";
function ProductCatWise({cat}){
    const { product_list,cartitems,setCartItems,addToCart,removeFromCart } = useContext(StoreContext);

    return (
    <div className="container mt-5">
      <div className="row g-3">
        {product_list.map((product) => {
            if(cat==='All' || cat===product.category)
          return (
            <div className="col-lg-3" key={product._id}>
              <div className="card">
                <img src={product.image} className="card-img-top" alt={product.name} />
                <div className="card-body">
                  <p className="card-text text-danger">{product.name}</p>
                  <p className="card-text text-success">
                    <FaIndianRupeeSign /> {product.price}
                  </p>
                <div>
                    {
                        !cartitems[product._id]?<FaCartPlus className="add-to-cart" onClick={()=>addToCart
                        (product._id)}/>:<div>
                            <FaRegMinusSquare className="cart-item-minus" onClick={()=>removeFromCart(product._id)}/>
                                {<span className="cart-counter">{cartitems[product._id]}

                                </span>}
                            <FaRegPlusSquare className="cart-item-plus" onClick={()=>addToCart(product._id)}/>
                            </div>
                    }
                </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
export default ProductCatWise