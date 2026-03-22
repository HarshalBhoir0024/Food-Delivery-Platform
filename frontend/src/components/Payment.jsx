import { useNavigate } from "react-router-dom";

function Payment({ makeOrder }) {

  const nav = useNavigate();

  const pay = () => {

    makeOrder();

    alert("Payment Success");

    nav("/orders");

  };

  return (

    <div className="payment">

      <h2>Payment</h2>

      <button onClick={pay}>
        Pay Now
      </button>

    </div>

  );

}

export default Payment;