import { useEffect, useState } from "react";
import axios from "axios";
import FoodCard from "./FoodCard";

function FoodList() {

  const [foods, setFoods] = useState([]);

  useEffect(() => {

    axios
      .get("http://localhost:5000/api/food")
      .then(res => setFoods(res.data));

  }, []);

  return (

    <div className="cards">

      {foods.map((f, i) => (

        <FoodCard
          key={i}
          food={f}
        />

      ))}

    </div>

  );

}

export default FoodList;