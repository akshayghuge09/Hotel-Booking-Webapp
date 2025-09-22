// import { useState, useEffect } from "react";
// import { ToastContainer, toast } from "react-toastify";
// import { useNavigate, useParams } from "react-router-dom";
// import axios from "axios";
// import "react-toastify/dist/ReactToastify.css";

// const AddHotelFoods = () => {
//   const { hotelId } = useParams();
//   const [hotelFoods, setHotelFoods] = useState([]);
//   const [foodId, setFoodId] = useState("");
//   const [allFoods, setAllFoods] = useState([]);
//   const navigate = useNavigate();

//   // Fetch foods for a hotel
//   const retrieveHotelFoods = async () => {
//     try {
//       const response = await axios.get(
//         `http://localhost:8080/api/food/hotel?hotelId=${hotelId}`
//       );
//       return response.data;
//     } catch (error) {
//       console.error("Error fetching hotel foods", error);
//     }
//   };

//   useEffect(() => {
//     const getHotelFoods = async () => {
//       const data = await retrieveHotelFoods();
//       if (data) {
//         setHotelFoods(data.foods || []);
//       }
//     };
//     getHotelFoods();
//   }, [hotelId]);





//   // Fetch all available foods
//  const retrieveAllFoods = async () => {
//   try {
//     const response = await axios.get(`http://localhost:8080/api/food/fetch`);
//     return response.data; // this will be the array
//   } catch (error) {
//     console.error("Error fetching foods", error);
//   }
// };


//   useEffect(() => {
//   const getAllFoods = async () => {
//     const data = await retrieveAllFoods();
//     if (data) {
//       // If API returns array directly
//       if (Array.isArray(data)) {
//         setAllFoods(data);
//       } else {
//         setAllFoods(data.foods || []);
//       }
//     }
//   };
//   getAllFoods();
// }, []);


//   // Add food to hotel
//   const saveHotelFood = async (e) => {
//     e.preventDefault();

//     if (!foodId) {
//       toast.error("Please select a food item", { position: "top-center" });
//       return;
//     }

//     let data = { hotelId, foodId };

//     try {
//       const res = await fetch("http://localhost:8080/api/food/hotel/add", {
//         method: "POST",
//         headers: {
//           Accept: "application/json",
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(data),
//       });

//       const result = await res.json();
//       toast.success(result.responseMessage || "Food added to hotel", {
//         position: "top-center",
//       });

//       // Refresh list
//       const updatedFoods = await retrieveHotelFoods();
//       setHotelFoods(updatedFoods.foods || []);
//     } catch (error) {
//       console.error("Error adding hotel food", error);
//       toast.error("Failed to add food", { position: "top-center" });
//     }
//   };

//   // Remove food from hotel (needs backend DELETE API for real delete)
//   const deleteHotelFood = (food) => {
//     setHotelFoods((prev) => prev.filter((f) => f.id !== food.id));
//     toast.info("Food removed (frontend only)", { position: "top-center" });
//   };

//   return (
//     <div className="mt-2 d-flex aligns-items-center justify-content-center">
//       <div
//         className="card form-card border-color custom-bg"
//         style={{ width: "45rem" }}
//       >
//         <div className="card-header bg-color text-center custom-bg-text">
//           <h3 className="card-title">Assign Food to Hotel</h3>
//         </div>
//         <div className="card-body text-color">
//           <form onSubmit={saveHotelFood}>
//             <div className="mb-3">
//               <label className="form-label">
//                 <b>Food</b>
//               </label>
//               <select
//   name="foodId"
//   onChange={(e) => setFoodId(Number(e.target.value))}
//   className="form-control"
// >
//   <option value="">Select Food</option>
//   {allFoods.map((food) => (
//     <option key={food.id} value={food.id}>
//       {food.foodName}
//     </option>
//   ))}
// </select>
//             </div>

//             <div className="d-flex justify-content-center mt-3">
//               <input
//                 type="submit"
//                 className="btn bg-color custom-bg-text"
//                 value="Add Food"
//               />
//             </div>
//           </form>

//           <div className="mt-5 text-center">
//             <h3>Hotel Foods</h3>
//           </div>

//           <div className="table-responsive mt-2">
//             <table className="table table-hover custom-bg-text text-center">
//               <thead className="bg-color table-bordered border-color">
//                 <tr>
//                   <th>Food Name</th>
//                   <th>Description</th>
//                   <th>Price</th>
//                   <th>Action</th>
//                 </tr>
//               </thead>
//               <tbody className="text-color">
//                 {hotelFoods.length > 0 ? (
//                   hotelFoods.map((food) => (
//                     <tr key={food.id}>
//                       <td>{food.foodName}</td>
//                       <td>{food.foodDescription}</td>
//                       <td>₹{food.foodPrice}</td>
//                       <td>
//                         <button
//                           className="btn bg-color custom-bg btn-sm"
//                           onClick={() => deleteHotelFood(food)}
//                         >
//                           Delete
//                         </button>
//                       </td>
//                     </tr>
//                   ))
//                 ) : (
//                   <tr>
//                     <td colSpan="4">No foods assigned to this hotel</td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>
//         <ToastContainer />
//       </div>
//     </div>
//   );
// };

// export default AddHotelFoods;


import { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

const AddHotelFoods = () => {
  const { hotelId } = useParams();

  const [hotelFoods, setHotelFoods] = useState([]); // will hold full food details
  const [foodId, setFoodId] = useState("");
  const [allFoods, setAllFoods] = useState([]);

  // Fetch hotel-food mappings (scenario C)
  const fetchHotelFoodMappings = async () => {
    try {
      const res = await axios.get(`http://localhost:8080/api/food/hotel?hotelId=${hotelId}`);
      return res.data; // array of {id, hotelId, foodId}
    } catch (err) {
      console.error("Error fetching hotel-food mappings:", err);
      return [];
    }
  };

  // Fetch single food details by id
  const fetchFoodById = async (id) => {
    try {
      const res = await axios.get(`http://localhost:8080/api/food/${id}`);
      return res.data; // full food object
    } catch (err) {
      console.error("Error fetching food details for id:", id, err);
      return null;
    }
  };

  // Fetch all foods for dropdown selection (assuming this API returns all food objects)
  const fetchAllFoods = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/food/fetch");
      return res.data;
    } catch (err) {
      console.error("Error fetching all foods:", err);
      return [];
    }
  };

  // On mount, load allFoods and hotelFoods (with full details)
  useEffect(() => {
    const loadData = async () => {
      // Fetch all foods for selection dropdown
      const foodsList = await fetchAllFoods();
      setAllFoods(foodsList);

      // Fetch hotel-food mappings
      const mappings = await fetchHotelFoodMappings();

      // Fetch detailed food info for each mapping
      const detailedFoodsPromises = mappings.map((mapping) =>
        fetchFoodById(mapping.foodId)
      );
      const detailedFoods = await Promise.all(detailedFoodsPromises);

      // Filter out any null responses
      setHotelFoods(detailedFoods.filter(Boolean));
    };

    loadData();
  }, [hotelId]);

  // Add new food to hotel
  const saveHotelFood = async (e) => {
    e.preventDefault();
    if (!foodId) {
      alert("Please select a food to add.");
      return;
    }

    try {
      const payload = { hotelId, facilityId: foodId }; // or use foodId: foodId depending on your backend
      // Adjust payload key if needed (probably foodId)
      const response = await axios.post(
        "http://localhost:8080/api/food/hotel/add",
        { hotelId, foodId },
        { headers: { "Content-Type": "application/json" } }
      );
      if (response.status === 200 || response.status === 201) {
        // Refresh the hotelFoods list after adding
        const mappings = await fetchHotelFoodMappings();
        const detailedFoodsPromises = mappings.map((mapping) =>
          fetchFoodById(mapping.foodId)
        );
        const detailedFoods = await Promise.all(detailedFoodsPromises);
        setHotelFoods(detailedFoods.filter(Boolean));
        setFoodId(""); // reset selection
      }
    } catch (err) {
      console.error("Error adding food to hotel:", err);
    }
  };

  // Delete a hotel food by mapping id (id from hotel-food mapping)
  const deleteHotelFood = async (mappingFood) => {
    try {
      // Assuming backend delete URL uses mapping id (not food id)
      await axios.delete(`http://localhost:8080/api/food/hotel/delete/${mappingFood.id}`);
      // Refresh hotelFoods after delete
      const mappings = await fetchHotelFoodMappings();
      const detailedFoodsPromises = mappings.map((mapping) =>
        fetchFoodById(mapping.foodId)
      );
      const detailedFoods = await Promise.all(detailedFoodsPromises);
      setHotelFoods(detailedFoods.filter(Boolean));
    } catch (err) {
      console.error("Error deleting hotel food:", err);
    }
  };

  return (
    <div className="mt-2 d-flex align-items-center justify-content-center">
      <div className="card form-card border-color custom-bg" style={{ width: "45rem" }}>
        <div className="card-header bg-color text-center custom-bg-text">
          <h3 className="card-title">Add Food to Hotel</h3>
        </div>
        <div className="card-body text-color">
          <form onSubmit={saveHotelFood}>
            <div className="mb-3">
              <label className="form-label">
                <b>Select Food</b>
              </label>
              <select
   name="foodId"
   onChange={(e) => setFoodId(Number(e.target.value))}
   className="form-control"
 >
   <option value="">Select Food</option>
   {allFoods.map((food) => (
     <option key={food.id} value={food.id}>
       {food.foodName}
     </option>
   ))}
 </select>
            </div>

            <div className="d-flex justify-content-center mt-3">
              <input
                type="submit"
                className="btn bg-color custom-bg-text"
                value="Add Food"
              />
            </div>
          </form>

          <div className="mt-5 text-center">
            <h3>Selected Hotel Foods</h3>
          </div>

          <div className="table-responsive mt-2">
            <table className="table table-hover custom-bg-text text-center">
              <thead className="bg-color table-bordered border-color">
                <tr>
                  <th>Food Name</th>
                  <th>Description</th>
                  <th>Price (₹)</th>
                  <th>Action</th>
                </tr>
              </thead>
             <tbody className="text-color" style={{color:"red"}}>
  {hotelFoods.length === 0 ? (
    <tr>
      <td colSpan="4">No foods added for this hotel yet.</td>
    </tr>
  ) : (
    hotelFoods.map((food) => (
      <tr key={food.id}>
        <td><b>{food.foodName || food.name}</b></td>
        <td>{food.foodDescription || food.description}</td>
        <td>{food.foodPrice || food.price}</td>
        <td>
          <button
            className="btn bg-color custom-bg btn-sm"
            onClick={() => alert("Delete not implemented yet")}
          >
            Delete
          </button>
        </td>
      </tr>
    ))
  )}
</tbody>

            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddHotelFoods;
