


import React, { useContext, useEffect, useState } from "react";
import "./PlaceOrder.css";
import { StoreContext } from "../../Context/StoreContext";
import { assets } from "../../assets/assets";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";

const PlaceOrder = () => {
  const [payment, setPayment] = useState("cod");
  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipcode: "",
    country: "",
    phone: "",
  });

  const {
    getTotalCartAmount,
    token,
    food_list,
    cartItems,
    url,
    setCartItems,
    currency,
    deliveryCharge,
  } = useContext(StoreContext);

  const navigate = useNavigate();

  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setData((data) => ({ ...data, [name]: value }));
  };

  const placeOrder = async (e) => {
    e.preventDefault();

    let orderItems = [];

    food_list.forEach((item) => {
      if (cartItems[item._id] > 0) {
        orderItems.push({
          _id: item._id,
          name: item.name,
          price: item.price,
          quantity: cartItems[item._id],
          image: item.image,
        });
      }
    });

    // default pickup address
    const pickupAddress = {
      street: "Canteen Pickup",
      city: "Campus",
      state: "Karnataka",
      zipcode: "000000",
      country: "India",
      phone: "0000000000",
    };

    // read applied promo from localStorage (set by Cart)
    const appliedPromo = (() => {
      try {
        return JSON.parse(localStorage.getItem('appliedPromo'));
      } catch {
        return null;
      }
    })();

    const subtotal = getTotalCartAmount();
    const delivery = subtotal === 0 ? 0 : deliveryCharge;
    const promoDiscount = appliedPromo ? Number(appliedPromo.amount) : 0;
    const finalAmount = Math.max(0, subtotal + delivery - promoDiscount);

    const orderData = {
      userId: localStorage.getItem("userId") || undefined,
      address: pickupAddress,
      items: orderItems,
      amount: Number(finalAmount) || 0,
      promoCode: appliedPromo?.code || undefined,
      promoId: appliedPromo?.promoId || undefined,
    };

    console.log("Sending orderData:", orderData);

    try {
      if (payment === "stripe") {
        const response = await axios.post(`${url}/api/order/place`, orderData, {
          headers: { "Content-Type": "application/json", token },
        });
        if (response.data.success) {
          window.location.replace(response.data.session_url);
        } else {
          toast.error("Something Went Wrong");
        }
      } else {
        const response = await axios.post(`${url}/api/order/placecod`, { ...orderData }, {
          headers: { "Content-Type": "application/json", token },
        });
        if (response.data.success) {
          toast.success(response.data.message);
          // remove applied promo after successful order
          localStorage.removeItem('appliedPromo');
          setCartItems({});
          navigate("/myorders");
        } else {
          toast.error(response.data.message || "Something Went Wrong");
        }
      }
    } catch (error) {
      console.error("placeOrder error:", error);
      toast.error("Error placing order");
    }
  };

  useEffect(() => {
    if (!token) {
      toast.error("To place an order, sign in first");
      navigate("/cart");
    } else if (getTotalCartAmount() === 0) {
      navigate("/cart");
    }
  }, [token]);

  return (
    <form onSubmit={placeOrder} className="place-order">
      <div className="place-order-right">
        <div className="cart-total">
          <h2>Cart Totals</h2>
          <div>
            <div className="cart-total-details">
              <p>Subtotal</p>
              <p>
                {currency}
                {getTotalCartAmount()}
              </p>
            </div>
            <hr />
            <div className="cart-total-details">
              <p>Delivery Fee</p>
              <p>
                {currency}
                {getTotalCartAmount() === 0 ? 0 : deliveryCharge}
              </p>
            </div>
            <hr />
            <div className="cart-total-details">
              <b>Total</b>
              <b>
                {currency}
                {getTotalCartAmount() === 0 ? 0 : getTotalCartAmount() + deliveryCharge}
              </b>
            </div>
          </div>
        </div>

        <div className="payment">
          <h2>Payment Method</h2>
          <div onClick={() => setPayment("cod")} className="payment-option">
            <img src={payment === "cod" ? assets.checked : assets.un_checked} alt="" />
            <p>COD ( Cash on delivery )</p>
          </div>
          <div onClick={() => setPayment("stripe")} className="payment-option">
            <img src={payment === "stripe" ? assets.checked : assets.un_checked} alt="" />
            <p>Stripe ( Credit / Debit )</p>
          </div>
        </div>

        <button className="place-order-submit" type="submit">
          {payment === "cod" ? "Place Order" : "Proceed To Payment"}
        </button>
      </div>
    </form>
  );
};

export default PlaceOrder;
