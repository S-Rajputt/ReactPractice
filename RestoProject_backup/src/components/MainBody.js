import RestaurantCard from "./RestaurantCard";
import restaurantsList from "../../utils/mockdata";

import {useState} from "react"


const MainBody = () => {


    /// this is the first hoook we use learn and use our project and it's to usefull for updating UI 
const [restoList, setrestoList]=useState(restaurantsList);

  return (
    <div className="body-container">
      <div className="filter-btn">
        <button onClick={()=>{
            const filterRestoList=restaurantsList.filter((res)=>
                res.info.avgRating>4.5
            )
            // console.log(filterRestoList)
            setrestoList(filterRestoList);
        }
        }>
            Top Rated Restaurants
        </button>
        {/* <h3> Search... </h3> */}
      </div>
      <div className="res-container">
        {
            restoList.map((res)=>(
                <RestaurantCard
                 key={res.info.id}
                resData={res}
                />
            ))
        }
      </div>
    </div>
  );
};

export default MainBody