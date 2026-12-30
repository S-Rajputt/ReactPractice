import RestaurantCard from "./RestaurantCard";
// import restaurantsList from "../../utils/mockdata";

import { useEffect, useState } from "react";

const MainBody = () => {
  /// this is the first hoook we use learn and use our project and it's to usefull for updating UI
  const [restoList, setrestoList] = useState([]);

  // We need to create a copy of filter resto

  const [filterRestaurantLits, setFilterRestaurantLits] = useState([]);


  const [searchText, setsearchText]= useState("")

  console.log("Main Body Render")

  // useEffect Hooks

  useEffect(() => {
    console.log("useefeect called");
    fetchData();
  }, []);

  const fetchData = async () => {
    const data = await fetch(
      "https://www.swiggy.com/dapi/restaurants/list/v5?lat=19.0748&lng=72.8856&collection=83639&tags=layout_CCS_Biryani&sortBy=&filters=&type=rcv2",
    );
    //  console.log("We fetch the data ", data)

    const json = await data.json();
    // console.log(json)

    const restaurants = json.data.cards
      .slice(3)
      .map((item) => item.card.card.info);

    //console.log(restaurants);

    //  console.log(json?.data?.cards[3]?.card?.card?.info);

    setrestoList(restaurants);

    setFilterRestaurantLits(restaurants)
  };

  return (
    <div className="body-container">
      <div className="filter-container">
        <div className="search">
            <input
            type="text"
            className="input-search"
            value={searchText}
            onChange={(e)=>{
              setsearchText(e.target.value)
            }}
            />
            <button className="search-btn" onClick={()=>{
              const searchFilter= restoList.filter((res)=>res.name.toLowerCase().includes(searchText.toLowerCase()))
              // console.log(searchFilter)
              setFilterRestaurantLits(searchFilter)
            }}>
              Search
            </button>
        </div>
        <div className="filter-btn">
          <button
            onClick={() => {
              const filterRestoList = restoList.filter(
                (res) => res.avgRating > 4,
              );
              // console.log(filterRestoList)
              setFilterRestaurantLits(filterRestoList);
            }}
          >
            Top Rated Restaurants
          </button>
          {/* <h3> Search... </h3> */}
        </div>
      </div>

      <div className="res-container">
        {filterRestaurantLits.map((res) => (
          <RestaurantCard key={res.id} resData={res} />
        ))}
      </div>
    </div>
  );
};

export default MainBody;
