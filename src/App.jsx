import { Routes,Route } from "react-router-dom"
import Navbar from "./Componets/Navbar"
import Home from "./Pages/Home"
import About from "./Pages/About"
import Service from "./Pages/Service"
import Contact from "./Pages/Contact"
import Cart from "./Pages/Cart"
import Order from "./Pages/Order"
import Footer from "./Componets/Footer"
import Product from "./Pages/Product"
import NoMatch from "./Pages/NoMatch"
function App()
{
  return(
    <div>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/service' element={<Service/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/Cart' element={<Cart/>}/>
        <Route path='/Order' element={<Order/>}/>
        <Route path="/Product" element={<Product/>}/>
        <Route path="*" element={<NoMatch/>}/>
       
        


      </Routes>
      <Footer/>
    </div>
    
  )
}
export default App