import { category_list } from "../assets/assets"
function OurCategories({cat,setCat})
{
    console.log(category_list)
    return(
        <div className="container mt-5">
            <h3 className="text-center">
                Explore The Categories of <br/>Our Backery Products
            </h3>
            <div className="our-categories">
                {
                    category_list.map((category)=>{
                        return(
                            <div className="cat-list p-1" key={category._id} onClick={()=> setCat(category.category_name)}>
                                <div className="card p-5" >
                                    <img src={category.category_image} className="card-img-top" alt="..."/>
                                    <div className="card-body">
                                        <p className="card-text fw-bold text-center">{category.category_name}</p>
                                    </div>
                                </div>
                            </div>
                        )
                    })
    
                }

            </div>

        </div>
    )
}
export default OurCategories