import { Link } from "react-router-dom";

function Cart({ cart }) {

  return (

    <div>

      <h2>Cart</h2>

      {cart.length === 0 &&

        <p>No item</p>

      }

      {cart.map((item, i) => (

        <p key={i}>
          {item.name} - ₹{item.price}
        </p>

      ))}

      {cart.length > 0 && (

        <Link to="/payment">

          <button>
            Go Payment
          </button>

        </Link>

      )}

    </div>

  );

}

export default Cart;