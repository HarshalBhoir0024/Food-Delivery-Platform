function Card({ food }) {

  return (

    <div className="card">

      <img
        src={food.image}
      />

      <h3>
        {food.name}
      </h3>

      <p>
        ₹ {food.price}
      </p>

      <p>
        ⭐ {food.rating}
      </p>

    </div>

  );

}

export default Card;