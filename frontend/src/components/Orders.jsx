function Orders({ orders }) {

  return (

    <div className="orders">

      <h2>Orders</h2>

      {orders.length === 0 && <p>No orders</p>}

      {orders.map((o, i) => (

        <p key={i}>
          {o.name} - ₹{o.price}
        </p>

      ))}

    </div>

  );

}

export default Orders;