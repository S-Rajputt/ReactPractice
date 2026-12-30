import { CDN_URL } from "../../utils/constants";

const RestaurantCard = (props) => {
    
    const {resData} = props;

  const { name, cuisines, avgRating, costForTwo, sla, cloudinaryImageId} = resData

  return (
    <div className="card-container">
      <img
        className="res-logo"
        alt="card-img"
        src={CDN_URL+ cloudinaryImageId}
      />
      <h3>{name}</h3>
      <h3>{cuisines.join(", ")}</h3>
      <h3>{avgRating} Stars</h3>
      <h3>{costForTwo} </h3>
      <h3>{sla.deliveryTime} min</h3>
    </div>
  );
};

export default RestaurantCard
