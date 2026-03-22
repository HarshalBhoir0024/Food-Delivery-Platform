import { useState, useEffect } from "react";

function CardList({ addToCart }) {
  const [foods, setFoods] = useState([]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setFoods([
      { name: "Pizza", price: 200, image: "https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg?auto=compress&cs=tinysrgb&h=200" },
      { name: "Burger", price: 120, image: "https://images.pexels.com/photos/775031/pexels-photo-775031.jpeg?auto=compress&cs=tinysrgb&h=200" },
      { name: "Biryani", price: 250, image: "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?auto=compress&cs=tinysrgb&h=200" },
      { name: "Noodles", price: 150, image: "https://images.pexels.com/photos/1199965/pexels-photo-1199965.jpeg?auto=compress&cs=tinysrgb&h=200" },
      { name: "Pasta", price: 180, image: "https://images.pexels.com/photos/1437267/pexels-photo-1437267.jpeg?auto=compress&cs=tinysrgb&h=200" },
      { name: "Fries", price: 90, image: "https://images.pexels.com/photos/1583884/pexels-photo-1583884.jpeg?auto=compress&cs=tinysrgb&h=200" },
      { name: "Sandwich", price: 100, image: "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?auto=compress&cs=tinysrgb&h=200" },
      { name: "Ice Cream", price: 80, image: "https://images.pexels.com/photos/1095550/pexels-photo-1095550.jpeg?auto=compress&cs=tinysrgb&h=200" }
    ]);
  }, []);

  return (
    <div className="cards" style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
      {foods.map((f, i) => (
        <div className="card" key={i} style={{ border: "1px solid #ccc", padding: "10px", width: "300px" }}>
          <img src={f.image} alt={f.name} style={{ width: "100%", height: "200px", objectFit: "cover" }} />
          <h3>{f.name}</h3>
          <p>₹ {f.price}</p>
          <button onClick={() => addToCart(f)} style={{ padding: "5px 10px", cursor: "pointer" }}>Add to Cart</button>
        </div>
      ))}
    </div>
  );
}

export default CardList;