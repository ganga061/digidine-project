// // import React, { useEffect, useState } from 'react'
// // import './Orders.css'
// // import { toast } from 'react-toastify';
// // import axios from 'axios';
// // import { assets, url, currency } from '../../assets/assets';

// // const Order = () => {

// //   const [orders, setOrders] = useState([]);

// //   const fetchAllOrders = async () => {
// //     const response = await axios.get(`${url}/api/order/list`)
// //     if (response.data.success) {
// //       setOrders(response.data.data.reverse());
// //     }
// //     else {
// //       toast.error("Error")
// //     }
// //   }

// //   const statusHandler = async (event, orderId) => {
// //     console.log(event, orderId);
// //     const response = await axios.post(`${url}/api/order/status`, {
// //       orderId,
// //       status: event.target.value
// //     })
// //     if (response.data.success) {
// //       await fetchAllOrders();
// //     }
// //   }


// //   useEffect(() => {
// //     fetchAllOrders();
// //   }, [])

// //   return (
// //     <div className='order add'>
// //       <h3>Order Page</h3>
// //       <div className="order-list">
// //         {orders.map((order, index) => (
// //           <div key={index} className='order-item'>
// //             <img src={assets.parcel_icon} alt="" />
// //             <div>
// //               <p className='order-item-food'>
// //                 {order.items.map((item, index) => {
// //                   if (index === order.items.length - 1) {
// //                     return item.name + " x " + item.quantity
// //                   }
// //                   else {
// //                     return item.name + " x " + item.quantity + ", "
// //                   }
// //                 })}
// //               </p>
// //               <p className='order-item-name'>{order.address.firstName + " " + order.address.lastName}</p>
// //               <div className='order-item-address'>
                
// //               </div>
// //               <p className='order-item-phone'>{order.address.phone}</p>
// //             </div>
// //             <p>Items : {order.items.length}</p>
// //             <p>{currency}{order.amount}</p>
// //             <select onChange={(e) => statusHandler(e, order._id)} value={order.status} name="" id="">
// //               <option value="Food Processing">Food Processing</option>
// //               <option value="Out for delivery">Out for delivery</option>
// //               <option value="Delivered">Delivered</option>
// //             </select>
// //           </div>
// //         ))}
// //       </div>
// //     </div>
// //   )
// // }

// // export default Order



import React, { useEffect, useState } from 'react';
import './Orders.css';
import { toast } from 'react-toastify';
import axios from 'axios';
import { assets, url, currency } from '../../assets/assets';

const Order = () => {
  const [orders, setOrders] = useState([]);
  const [searchDate, setSearchDate] = useState('');

  const fetchAllOrders = async () => {
    const response = await axios.get(`${url}/api/order/list`);
    if (response.data.success) {
      setOrders(response.data.data.reverse());
    } else {
      toast.error("Error fetching orders");
    }
  };

  const statusHandler = async (event, orderId) => {
    const response = await axios.post(`${url}/api/order/status`, {
      orderId,
      status: event.target.value,
    });
    if (response.data.success) {
      await fetchAllOrders();
    }
  };

  useEffect(() => {
    fetchAllOrders();
  }, []);

  // Filter by date
  const filteredOrders = searchDate
    ? orders.filter(order => {
        const orderDate = new Date(order.createdAt).toLocaleDateString();
        const selectedDate = new Date(searchDate).toLocaleDateString();
        return orderDate === selectedDate;
      })
    : orders;

  return (
    <div className="order add">
      <h3>Orders Page</h3>

      {/* 🔍 Search by Date */}
      <div className="search-bar">
        <input
          type="date"
          value={searchDate}
          onChange={(e) => setSearchDate(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="order-list">
        {filteredOrders.map((order, index) => {
          const date = new Date(order.createdAt);
          const formattedDate = date.toLocaleDateString();
          const formattedTime = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

          return (
            <div key={index} className="order-item">
              <img src={assets.parcel_icon} alt="" />
              <div>
                <p className="order-item-food">
                  {order.items.map((item, idx) =>
                    idx === order.items.length - 1
                      ? `${item.name} x ${item.quantity}`
                      : `${item.name} x ${item.quantity}, `
                  )}
                </p>
                <p>

                </p>
                
                <p><b>Date:</b> {formattedDate}</p>
                <p><b>Time:</b> {formattedTime}</p>
                <br>
                </br>
              </div>
              <p>Items: {order.items.length}</p>
              <p>{currency}{order.amount}</p>
              <select onChange={(e) => statusHandler(e, order._id)} value={order.status}>
                <option value="Food Processing">Food Processing</option>
                <option value="Out for delivery">Out for delivery</option>
                <option value="Delivered">Delivered</option>
              </select>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Order;




// import React, { useEffect, useState } from "react";
// import "./Orders.css";
// import { toast } from "react-toastify";
// import axios from "axios";
// import { assets, url, currency } from "../../assets/assets";

// const Order = () => {
//   const [orders, setOrders] = useState([]);
//   const [filteredOrders, setFilteredOrders] = useState([]);
//   const [filterStatus, setFilterStatus] = useState("All");

//   const fetchAllOrders = async () => {
//     const response = await axios.get(`${url}/api/order/list`);
//     if (response.data.success) {
//       const sorted = response.data.data.reverse();
//       setOrders(sorted);
//       setFilteredOrders(sorted);
//     } else {
//       toast.error("Error fetching orders");
//     }
//   };

//   const statusHandler = async (event, orderId) => {
//     const response = await axios.post(`${url}/api/order/status`, {
//       orderId,
//       status: event.target.value,
//     });
//     if (response.data.success) {
//       await fetchAllOrders();
//     }
//   };

//   // ✅ Filter logic
//   const handleFilter = (status) => {
//     setFilterStatus(status);
//     if (status === "All") {
//       setFilteredOrders(orders);
//     } else {
//       const filtered = orders.filter((o) => o.status === status);
//       setFilteredOrders(filtered);
//     }
//   };

//   useEffect(() => {
//     fetchAllOrders();
//   }, []);

//   return (
//     <div className="order add">
//       <h3>Order Page</h3>

//       {/* 🔘 Filter Buttons */}
//       <div className="order-filter-buttons">
//         <button
//           className={filterStatus === "All" ? "active" : ""}
//           onClick={() => handleFilter("All")}
//         >
//           All
//         </button>
//         <button
//           className={filterStatus === "Food Processing" ? "active processing" : "processing"}
//           onClick={() => handleFilter("Food Processing")}
//         >
//           Food Processing
//         </button>
//         <button
//           className={filterStatus === "Delivered" ? "active delivered" : "delivered"}
//           onClick={() => handleFilter("Delivered")}
//         >
//           Delivered
//         </button>
//       </div>

//       {/* Orders List */}
//       <div className="order-list">
//         {filteredOrders.map((order, index) => {
//           const dateObj = new Date(order.createdAt);
//           const formattedDate = dateObj.toLocaleDateString();
//           const formattedTime = dateObj.toLocaleTimeString([], {
//             hour: "2-digit",
//             minute: "2-digit",
//           });

//           return (
//             <div key={index} className="order-item">
//               <img src={assets.parcel_icon} alt="" />
//               <div>
//                 <p className="order-item-food">
//                   {order.items.map((item, i) =>
//                     i === order.items.length - 1
//                       ? `${item.name} x ${item.quantity}`
//                       : `${item.name} x ${item.quantity}, `
//                   )}
//                 </p>
//                 <p className="order-item-name">
//                   {order.address.firstName} {order.address.lastName}
//                 </p>
//                 <p className="order-item-phone">{order.address.phone}</p>
//               </div>
//               <p>Items: {order.items.length}</p>
//               <p>{currency}{order.amount}</p>
//               <p>
//                 <b>{order.status}</b>
//               </p>
//               <p>
//                 Date: {formattedDate} <br />
//                 Time: {formattedTime}
//               </p>
//               <select
//                 onChange={(e) => statusHandler(e, order._id)}
//                 value={order.status}
//               >
//                 <option value="Food Processing">Food Processing</option>
//                 <option value="Out for delivery">Out for delivery</option>
//                 <option value="Delivered">Delivered</option>
//               </select>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// };

// export default Order;
