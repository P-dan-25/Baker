import { createContext, useState } from "react"
import { product_list, our_team } from "../assets/assets"


export const StoreContext=createContext(null)
const StoreContextProvider =(props)=>{
    const[cartitems,setCartItems]=useState({})

    const addToCart=(itemid)=>{
        if(!cartitems[itemid]){
            setCartItems((prev)=>({...prev,[itemid]:1}))
        }
        else
        {
            setCartItems((prev)=>({...prev,[itemid]:prev[itemid]+1}))
        }
    }
    const removeFromCart=(itemid)=>{
        setCartItems((prev)=>({...prev,[itemid]:prev[itemid]-1}))
    }
    const getTotalCartAmount=()=>{
        let totalAmount=0
        for(const item in cartitems)
        {
            if(cartitems[item]>0)
            {
                let iteminfo=product_list.find((product)=>product._id==item)
                totalAmount=totalAmount+iteminfo.price*cartitems[item]
            }
        }
        return totalAmount
    }
    const contextValue={
        product_list,
        our_team,
        cartitems,
        setCartItems,
        addToCart,
        removeFromCart,
        getTotalCartAmount
    }
    return(
         <StoreContext.Provider value={contextValue}>
            {props.children}
        </StoreContext.Provider>
    )
}
export default StoreContextProvider