import { Link } from "react-router-dom";

function Navbar() {

  return (

    <div className="navbar">

      <h2>

        <img
          src="https://cdn-icons-png.flaticon.com/512/1046/1046784.png"
          width="35"
          style={{ marginRight: "10px" }}
        />

        Food Delivery

      </h2>

      <div>

        <Link to="/">Home</Link>

        <Link to="/cart">Cart</Link>

        <Link to="/orders">Orders</Link>

        <Link to="/login">Login</Link>

      </div>

    </div>

  );

}

export default Navbar;