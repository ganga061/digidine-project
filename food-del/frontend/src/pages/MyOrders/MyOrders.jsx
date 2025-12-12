// // // import React, { useContext, useEffect, useState } from 'react'
// // // import './MyOrders.css'
// // // import axios from 'axios'
// // // import { StoreContext } from '../../Context/StoreContext';
// // // import { assets } from '../../assets/assets';

// // // const MyOrders = () => {
  
// // //   const [data,setData] =  useState([]);
// // //   const {url,token,currency} = useContext(StoreContext);

// // //   const fetchOrders = async () => {
// // //     const response = await axios.post(url+"/api/order/userorders",{},{headers:{token}});
// // //     setData(response.data.data)
// // //   }

// // //   useEffect(()=>{
// // //     if (token) {
// // //       fetchOrders();
// // //     }
// // //   },[token])

// // //   return (
// // //     <div className='my-orders'>
// // //       <h2>My Orders</h2>
// // //       <div className="container">
// // //         {data.map((order,index)=>{
// // //           return (
// // //             <div key={index} className='my-orders-order'>
// // //                 <img src={assets.parcel_icon} alt="" />
// // //                 <p>{order.items.map((item,index)=>{
// // //                   if (index === order.items.length-1) {
// // //                     return item.name+" x "+item.quantity
// // //                   }
// // //                   else{
// // //                     return item.name+" x "+item.quantity+", "
// // //                   }
                  
// // //                 })}</p>
// // //                 <p>{currency}{order.amount}.00</p>
// // //                 <p>Items: {order.items.length}</p>
// // //                 <p><span>&#x25cf;</span> <b>{order.status}</b></p>
// // //                 <button onClick={fetchOrders}>Track Order</button>
// // //             </div>
// // //           )
// // //         })}
// // //       </div>
// // //     </div>
// // //   )
// // // }

// // // export default MyOrders



// // import React, { useContext, useEffect, useState } from 'react';
// // import './MyOrders.css';
// // import axios from 'axios';
// // import { StoreContext } from '../../Context/StoreContext';
// // import { assets } from '../../assets/assets';

// // const MyOrders = () => {
// //   const [data, setData] = useState([]);
// //   const [searchDate, setSearchDate] = useState('');
// //   const { url, token, currency } = useContext(StoreContext);

// //   const fetchOrders = async () => {
// //     const response = await axios.post(url + "/api/order/userorders", {}, { headers: { token } });
// //     if (response.data.success) {
// //       setData(response.data.data.reverse());
// //     }
// //   };

// //   useEffect(() => {
// //     if (token) fetchOrders();
// //   }, [token]);

// //   // Filter orders by selected date
// //   const filteredData = searchDate
// //     ? data.filter(order => {
// //         const orderDate = new Date(order.createdAt).toLocaleDateString();
// //         const selectedDate = new Date(searchDate).toLocaleDateString();
// //         return orderDate === selectedDate;
// //       })
// //     : data;

// //   return (
// //     <div className="my-orders">
// //       <h2>My Orders</h2>

// //       {/* 🔍 Search by Date */}
// //       <div className="search-bar">
// //         <input
// //           type="date"
// //           value={searchDate}
// //           onChange={(e) => setSearchDate(e.target.value)}
// //           className="search-input"
// //         />
// //       </div>

// //       <div className="container">
// //         {filteredData.map((order, index) => {
// //           const date = new Date(order.createdAt);
// //           const formattedDate = date.toLocaleDateString();
// //           const formattedTime = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

// //           return (
// //             <div key={index} className="my-orders-order">
// //               <img src={assets.parcel_icon} alt="" />
// //               <p>
// //                 {order.items.map((item, idx) =>
// //                   idx === order.items.length - 1
// //                     ? `${item.name} x ${item.quantity}`
// //                     : `${item.name} x ${item.quantity}, `
// //                 )}
// //               </p>
// //               <p>{currency}{order.amount}.00</p>
// //               <p>Items: {order.items.length}</p>
// //               <p><span>&#x25cf;</span> <b>{order.status}</b></p>
// //               <p><b>Date:</b> {formattedDate}</p>
// //               <p><b>Time:</b> {formattedTime}</p>
// //               <button onClick={fetchOrders}>Track Order</button>
// //             </div>
// //           );
// //         })}
// //       </div>
// //     </div>
// //   );
// // };

// // export default MyOrders;

// // update on the below code 09-10-15:23

// import React, { useContext, useEffect, useState } from 'react';
// import './MyOrders.css';
// import axios from 'axios';
// import { StoreContext } from '../../Context/StoreContext';
// import { assets } from '../../assets/assets';

// const MyOrders = () => {
//   const [data, setData] = useState([]);
//   const [searchDate, setSearchDate] = useState('');
//   const { url, token, currency } = useContext(StoreContext);

//   const fetchOrders = async () => {
//     try {
//       const response = await axios.post(url + '/api/order/userorders', {}, { headers: { token } });
//       if (response.data.success) {
//         setData(response.data.data.reverse());
//       }
//     } catch (error) {
//       console.error('Error fetching orders:', error);
//     }
//   };

//   useEffect(() => {
//     if (token) fetchOrders();
//   }, [token]);

//   // ✅ Filter orders by selected date
//   const filteredData = searchDate
//     ? data.filter(order => {
//         const orderDate = new Date(order.createdAt).toLocaleDateString();
//         const selectedDate = new Date(searchDate).toLocaleDateString();
//         return orderDate === selectedDate;
//       })
//     : data;

//   return (
//     <div className="my-orders">
//       <h2>My Orders</h2>

//       {/* 🔍 Search by Date */}
//       <div className="search-bar">
//         <input
//           type="date"
//           value={searchDate}
//           onChange={(e) => setSearchDate(e.target.value)}
//           className="search-input"
//         />
//       </div>

//       <div className="container">
//         {filteredData.map((order, index) => {
//           const date = new Date(order.createdAt);
//           const formattedDate = date.toLocaleDateString();
//           const formattedTime = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

//           return (
//             <div key={index} className="my-orders-order">
//               <img src={assets.parcel_icon} alt="Parcel" />
//               <p>
//                 {order.items.map((item, idx) =>
//                   idx === order.items.length - 1
//                     ? `${item.name} x ${item.quantity}`
//                     : `${item.name} x ${item.quantity}, `
//                 )}
//               </p>
//               <p>{currency}{order.amount}.00</p>
//               <p>Items: {order.items.length}</p>
//               <p><span>&#x25cf;</span> <b>{order.status}</b></p>
//               <p><b>Date:</b> {formattedDate}</p>
//               <p><b>Time:</b> {formattedTime}</p>
//               <button onClick={fetchOrders}>Track Order</button>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// };

// export default MyOrders;




import React, { useContext, useEffect, useState } from "react";
import "./MyOrders.css";
import axios from "axios";
import { StoreContext } from "../../Context/StoreContext";
import { assets } from "../../assets/assets";

const MyOrders = () => {
  const [data, setData] = useState([]);
  const [searchDate, setSearchDate] = useState("");
  const { url, token, currency } = useContext(StoreContext);

  const fetchOrders = async () => {
    try {
      const response = await axios.post(
        url + "/api/order/userorders",
        {},
        { headers: { token } }
      );
      if (response.data.success) {
        setData(response.data.data.reverse());
      }
    } catch (error) {
      console.error("Error fetching orders:", error);
    }
  };

  useEffect(() => {
    if (token) fetchOrders();
  }, [token]);

  // ✅ Cancel order and trigger promo email
  const handleCancel = async (orderId, amount) => {
    if (!window.confirm("Are you sure you want to cancel this order?")) return;
    try {
      const response = await axios.post(
        `${url}/api/order/cancel/${orderId}`,
        {},
        { headers: { token } }
      );
      if (response.data.success) {
        alert("Order cancelled! Promo code has been sent to your email.");
        fetchOrders(); // refresh list
      } else {
        alert(response.data.message || "Unable to cancel order.");
      }
    } catch (error) {
      console.error("Cancel error:", error);
      alert("Something went wrong while cancelling.");
    }
  };

  // ✅ Filter orders by selected date
  const filteredData = searchDate
    ? data.filter((order) => {
        const orderDate = new Date(order.createdAt).toLocaleDateString();
        const selectedDate = new Date(searchDate).toLocaleDateString();
        return orderDate === selectedDate;
      })
    : data;

  return (
    <div className="my-orders">
      <h2>My Orders</h2>

      {/* 🔍 Search by Date */}
      <div className="search-bar">
        <input
          type="date"
          value={searchDate}
          onChange={(e) => setSearchDate(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="container">
        {filteredData.map((order, index) => {
          const date = new Date(order.createdAt);
          const formattedDate = date.toLocaleDateString();
          const formattedTime = date.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          });

          // disable cancel if order is out for delivery or delivered
          const disableCancel =
            order.status === "out for delivery" ||
            order.status === "delivered";

          return (
            <div key={index} className="my-orders-order">
              <img src={assets.parcel_icon} alt="Parcel" />
              <p>
                {order.items.map((item, idx) =>
                  idx === order.items.length - 1
                    ? `${item.name} x ${item.quantity}`
                    : `${item.name} x ${item.quantity}, `
                )}
              </p>
              <p>
                {currency}
                {order.amount}.00
              </p>
              <p>Items: {order.items.length}</p>
              <p>
                <span>&#x25cf;</span> <b>{order.status}</b>
              </p>
              <p>
                <b>Date:</b> {formattedDate}
              </p>
              <p>
                <b>Time:</b> {formattedTime}
              </p>

              {/* 🟠 Cancel + Track buttons */}
              <div className="order-buttons">
                
                <button
                  onClick={() => handleCancel(order._id, order.amount)}
                  disabled={disableCancel}
                  style={{
                    backgroundColor: disableCancel ? "#ccc" : "#4dff5cff",
                    cursor: disableCancel ? "not-allowed" : "pointer",
                  }}
                >
                  Cancel Order
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MyOrders;

