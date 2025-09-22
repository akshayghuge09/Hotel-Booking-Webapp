import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const GetAllFoods = () => {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const retrieveAllFoods = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/food/fetch");
      return response.data;
    } catch (err) {
      setError("Failed to fetch food data. Please try again.");
      return null;
    }
  };

  useEffect(() => {
    const getAllFoods = async () => {
      const allFoods = await retrieveAllFoods();
      if (allFoods && allFoods.foods) {
        setFoods(allFoods.foods);
      }
      setLoading(false);
    };

    getAllFoods();
  }, []);

  if (loading) {
    return <div className="alert alert-info">Loading foods...</div>;
  }

  if (error) {
    return <div className="alert alert-danger">{error}</div>;
  }

  return (
    <div className="list-group form-card border-color">
      <div className="list-group-item list-group-item-action bg-color custom-bg-text">
        <b>All Foods</b>
      </div>

      {foods.length > 0 ? (
        foods.map((food) => (
          <Link
            key={food.id}
            to={`/food/${food.id}`}
            className="list-group-item list-group-item-action text-color custom-bg"
          >
            <b>{food.name}</b> – {food.category} ({food.price}₹)
          </Link>
        ))
      ) : (
        <div className="list-group-item">No food items available.</div>
      )}
    </div>
  );
};

export default GetAllFoods;
