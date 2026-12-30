import { useEffect } from "react";

const RestaurantsMenu =()=>{

    useEffect(()=>{
        console.log("useeffect called")
        fetchMenu();
    }, [])

    const fetchMenu = async () =>{
        const data= await fetch("https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=19.0748&lng=72.8856&restaurantId=374548&catalog_qa=undefined&query=Biryani&submitAction=ENTER&source=collection");

        const response = await data.text();

    console.log("Status:", data.status);
    console.log("Response:", response);
}

    return (
        <div className="resMenu">
            <h1 className="resName">Hotel Empire</h1>
            <h2>Rating, 450 for two</h2>
            <h2>Cusins</h2>
            <ul className="resMenu-list">
                <li>
                    all the menu
                </li>
            </ul>
        </div>
    )
}

export default RestaurantsMenu;