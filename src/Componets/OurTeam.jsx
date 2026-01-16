import { useContext } from "react"
import { StoreContext } from "../context/StoreContext"

function OurTeam()
{
    const{our_team}=useContext(StoreContext)
    return(
        <div className="container mt-5">
            <h3 className="text-center">We're Super Professional At Our Skills</h3>
            <div className="container mt-5">
                <div className="row gy-5">
                    {
                        our_team.map((team)=>{
                            return(
                                <div className="col-lg-3" key={team._id}>
                                    <img src={team.image} alt="" className="img-fluid"/>
                                </div>
                            )
                        })
                    }
                </div>
            </div>


        </div>
    )
}
export default OurTeam