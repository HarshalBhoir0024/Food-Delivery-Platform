import { useState } from "react";

import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import CardList from "./components/CardList";
import Footer from "./components/Footer";

import Cart from "./components/Cart";
import Orders from "./components/Orders";
import Login from "./components/Login";
import Payment from "./components/Payment";

import { Routes, Route } from "react-router-dom";

import "./App.css";

function App() {

  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);

  const addToCart = (item) => {

    setCart([...cart, item]);

  };

  const makeOrder = () => {

    setOrders([...orders, ...cart]);

    setCart([]);

  };

  return (

    <>
      <Navbar />

      <Routes>

        <Route
          path="/"
          element={
            <>
              <Banner />
              <CardList addToCart={addToCart} />
            </>
          }
        />

        <Route
          path="/cart"
          element={<Cart cart={cart} />}
        />

        <Route
          path="/payment"
          element={
            <Payment makeOrder={makeOrder} />
          }
        />

        <Route
          path="/orders"
          element={
            <Orders orders={orders} />
          }
        />

        <Route
          path="/login"
          element={<Login />}
        />

      </Routes>

      <Footer />

    </>

  );

}

export default App;