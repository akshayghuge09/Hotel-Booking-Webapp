// import { Link } from "react-router-dom";
// import { useState, useEffect } from "react";
// import axios from "axios";
// import { useParams } from "react-router-dom";

// const GetHotelFoodMenu = () => {
//   const { hotelId } = useParams();

//   console.log("FETCHED HOTEL ID : " + hotelId);

//   const [foods, setFoods] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   const retrieveAllFoods = async () => {
//     try {
//       const response = await axios.get(
//         `http://localhost:8080/api/food/hotel?hotelId=${hotelId}`
//       );
//       return response.data;
//     } catch (err) {
//       setError("Failed to fetch food menu. Please try again.");
//       return null;
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     const getAllFoods = async () => {
//       const allFoods = await retrieveAllFoods();
//       if (allFoods && allFoods.foods) {
//         setFoods(allFoods.foods);
//       }
//     };

//     getAllFoods();
//   }, [hotelId]);

//   if (loading) {
//     return <p className="text-center mt-3">Loading menu...</p>;
//   }

//   if (error) {
//     return <p className="text-danger text-center mt-3">{error}</p>;
//   }

//   return (
//     <div
//       className="list-group form-card border-color"
//       style={{
//         height: "25rem",
//       }}
//     >
//       <Link
//         to="#"
//         className="list-group-item list-group-item-action bg-color custom-bg-text"
//       >
//         <b>Hotel Food Menu</b>
//       </Link>

//       <div style={{ overflowY: "auto" }}>
//         {foods.length > 0 ? (
//           foods.map((food, index) => (
//             <Link
//               key={index}
//               to="#"
//               className="list-group-item list-group-item-action text-color custom-bg"
//             >
//               <div className="d-flex justify-content-between">
//                 <b>{food.name}</b>
//                 <span>₹{food.price}</span>
//               </div>
//             </Link>
//           ))
//         ) : (
//           <p className="text-center mt-2">No food items available.</p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default GetHotelFoodMenu;

import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

const GetHotelFoodMenu = () => {
  const { hotelId } = useParams();

  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch hotel-food mappings
  const fetchHotelFoods = async () => {
    try {
      const response = await axios.get(
        `http://localhost:8080/api/food/hotel?hotelId=${hotelId}`
      );
      return response.data; // Array of { id, hotelId, foodId }
    } catch (err) {
      setError("Failed to fetch food menu mappings.");
      return null;
    }
  };

  // Fetch food details for a single foodId
  const fetchFoodDetails = async (foodId) => {
    try {
      const response = await axios.get(`http://localhost:8080/api/food/${foodId}`);
      return response.data; // Food object {id, name, price, ...}
    } catch (err) {
      console.error("Failed to fetch food details for id:", foodId);
      return null;
    }
  };

  useEffect(() => {
    const getFoodsWithDetails = async () => {
      setLoading(true);
      setError(null);

      const hotelFoods = await fetchHotelFoods();
      if (!hotelFoods) {
        setLoading(false);
        return;
      }

      // Get unique foodIds to avoid duplicate calls
      const uniqueFoodIds = [...new Set(hotelFoods.map(hf => hf.foodId))];

      // Fetch details for each unique foodId in parallel
      const foodsData = await Promise.all(
        uniqueFoodIds.map(id => fetchFoodDetails(id))
      );

      // Filter out any null responses
      const validFoods = foodsData.filter(f => f !== null);

      setFoods(validFoods);
      setLoading(false);
    };

    getFoodsWithDetails();
  }, [hotelId]);

  if (loading) {
    return <p className="text-center mt-3">Loading menu...</p>;
  }

  if (error) {
    return <p className="text-danger text-center mt-3">{error}</p>;
  }

  return (
    <div
      className="list-group form-card border-color"
      style={{
        height: "25rem",
      }}
    >
      <Link
        to="#"
        className="list-group-item list-group-item-action bg-color custom-bg-text"
      >
        <b>Hotel Food Menu</b>
      </Link>

      <div style={{ overflowY: "auto" }}>
        {foods.length > 0 ? (
          foods.map((food) => (
            <Link
              key={food.id}
              to="#"
              className="list-group-item list-group-item-action text-color custom-bg"
            >
              <div className="d-flex justify-content-between">
                <b>{food.foodName}</b>
                <span>₹{food.foodPrice}</span>
              </div>
            </Link>
          ))
        ) : (
          <p className="text-center mt-2">No food items available.</p>
        )}
      </div>
    </div>
  );
};

export default GetHotelFoodMenu;
