import bread7 from '../assets/bread7.jpg'
import baker8 from '../assets/baker8.jpg'
function AboutUs()
{
    return(
        <div className="container mt-5">
            <div className="row">
                <div className="col-lg-6">
                    <h3>What Do WE Offer For You?</h3>
                    <p>At Baker, we offer a delightful range of freshly baked treats made with love and the finest ingredients. From soft breads and creamy pastries to decadent cakes and cookies, every bite is crafted to bring you joy and satisfaction. Our bakers combine traditional recipes with modern flavors to create something truly special for every occasion. Whether you’re celebrating a big event or just craving something sweet,
                         we’ve got you covered. Enjoy freshness, flavor, and a warm experience — only at Baker.</p>
                         <div className="row">
                            <div className="col-lg-6">
                                <h4>Quality Product</h4>
                                <p>Freshly baked with premium ingredients for unmatched quality and taste.</p>
                            </div>
                            <div className="col-lg-6">
                                <h4>Custom Product</h4>
                                <p>“Personalized cakes and bakes made just the way you love.”</p>
                            </div>
                         </div>
                         <div className="row">
                            <div className="col-lg-6">
                                <h4>Online Order</h4>
                                <p>“Convenient online ordering — your favorite treats delivered fresh to your door.”</p>
                            </div>
                            <div className="col-lg-6">
                                <h4>Home Delivery</h4>
                                <p>“Fast and fresh home delivery, bringing bakery goodness right to you.”</p>
                            </div>
                         </div>
                </div>
                <div className="col-lg-6">
                    <div className="row gy-3">
                        <div className='col-lg-6'>
                            <img src={bread7} alt='' className='img-flud'/>
                        </div>
                        <div className='col-lg-6'>
                            <img src={baker8} alt='' className='img-flud'/>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}
export default AboutUs