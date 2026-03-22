function FoodCard({ food }) {

  return (

    <div className="card">

      <img src={food.image} />

      <h3>{food.name}</h3>

      <p>₹ {food.price}</p>

      <p>⭐ {food.rating}</p>

      <button>
        Add to Cart
      </button>

    </div>

  );

}

export default FoodCard;