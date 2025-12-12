// import React, { useContext } from 'react'
// import './Cart.css'
// import { StoreContext } from '../../Context/StoreContext'
// import { useNavigate } from 'react-router-dom';

// const Cart = () => {

//   const {cartItems, food_list, removeFromCart,getTotalCartAmount,url,currency,deliveryCharge} = useContext(StoreContext);
//   const navigate = useNavigate();

//   return (
//     <div className='cart'>
//       <div className="cart-items">
//         <div className="cart-items-title">
//           <p>Items</p> <p>Title</p> <p>Price</p> <p>Quantity</p> <p>Total</p> <p>Remove</p>
//         </div>
//         <br />
//         <hr />
//         {food_list.map((item, index) => {
//           if (cartItems[item._id]>0) {
//             return (<div key={index}>
//               <div className="cart-items-title cart-items-item">
//                 <img src={url+"/images/"+item.image} alt="" />
//                 <p>{item.name}</p>
//                 <p>{currency}{item.price}</p>
//                 <div>{cartItems[item._id]}</div>
//                 <p>{currency}{item.price*cartItems[item._id]}</p>
//                 <p className='cart-items-remove-icon' onClick={()=>removeFromCart(item._id)}>x</p>
//               </div>
//               <hr />
//             </div>)
//           }
//         })}
//       </div>
//       <div className="cart-bottom">
//         <div className="cart-total">
//           <h2>Cart Totals</h2>
//           <div>
//             <div className="cart-total-details"><p>Subtotal</p><p>{currency}{getTotalCartAmount()}</p></div>
//             <hr />
//             <div className="cart-total-details"><p>Delivery Fee</p><p>{currency}{getTotalCartAmount()===0?0:deliveryCharge}</p></div>
//             <hr />
//             <div className="cart-total-details"><b>Total</b><b>{currency}{getTotalCartAmount()===0?0:getTotalCartAmount()+deliveryCharge}</b></div>
//           </div>
//           <button onClick={()=>navigate('/order')}>PROCEED TO CHECKOUT</button>
//         </div>
//         <div className="cart-promocode">
//           <div>
//             <p>If you have a promo code, Enter it here</p>
//             <div className='cart-promocode-input'>
//               <input type="text" placeholder='promo code'/>
//               <button>Submit</button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default Cart


import React, { useContext, useEffect, useState } from 'react'
import './Cart.css'
import { StoreContext } from '../../Context/StoreContext'
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Cart = () => {
  const {cartItems, food_list, removeFromCart,getTotalCartAmount,url,currency,deliveryCharge, token} = useContext(StoreContext);
  const navigate = useNavigate();

  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('appliedPromo')) || null;
    } catch (e) { return null; }
  });
  const [applying, setApplying] = useState(false);

  useEffect(() => {
    // keep localStorage in sync
    if (appliedPromo) localStorage.setItem('appliedPromo', JSON.stringify(appliedPromo));
    else localStorage.removeItem('appliedPromo');
  }, [appliedPromo]);

  const applyPromo = async () => {
    if (!promoInput) return alert('Enter promo code');
    if (!token) return alert('Please login to apply promo');

    setApplying(true);
    try {
      const res = await axios.post(`${url}/api/promo/apply`, { code: promoInput }, { headers: { token } });
      if (res.data.success) {
        setAppliedPromo({
          code: res.data.data.code,
          amount: res.data.data.amount,
          promoId: res.data.data.promoId
        });
        alert(`Promo applied: ₹${res.data.data.amount} off`);
      } else {
        setAppliedPromo(null);
        alert(res.data.message || 'Invalid promo');
      }
    } catch (err) {
      console.error('applyPromo error', err);
      alert('Error applying promo');
    } finally {
      setApplying(false);
    }
  }

  // totals:
  const subtotal = getTotalCartAmount();
  const delivery = subtotal === 0 ? 0 : deliveryCharge;
  const discount = appliedPromo ? Number(appliedPromo.amount) : 0;
  const total = Math.max(0, subtotal + delivery - discount);

  return (
    <div className='cart'>
      <div className="cart-items">
        <div className="cart-items-title">
          <p>Items</p> <p>Title</p> <p>Price</p> <p>Quantity</p> <p>Total</p> <p>Remove</p>
        </div>
        <br />
        <hr />
        {food_list.map((item, index) => {
          if (cartItems[item._id]>0) {
            return (<div key={index}>
              <div className="cart-items-title cart-items-item">
                <img src={url+"/images/"+item.image} alt="" />
                <p>{item.name}</p>
                <p>{currency}{item.price}</p>
                <div>{cartItems[item._id]}</div>
                <p>{currency}{item.price*cartItems[item._id]}</p>
                <p className='cart-items-remove-icon' onClick={()=>removeFromCart(item._id)}>x</p>
              </div>
              <hr />
            </div>)
          }
          return null;
        })}
      </div>

      <div className="cart-bottom">
        <div className="cart-total">
          <h2>Cart Totals</h2>
          <div>
            <div className="cart-total-details"><p>Subtotal</p><p>{currency}{subtotal}</p></div>
            <hr />
            <div className="cart-total-details"><p>Delivery Fee</p><p>{currency}{delivery}</p></div>
            <hr />
            { discount > 0 && (
              <>
                <div className="cart-total-details"><p>Promo Discount</p><p>- {currency}{discount}</p></div>
                <hr />
              </>
            )}
            <div className="cart-total-details"><b>Total</b><b>{currency}{total}</b></div>
          </div>
          <button onClick={()=>navigate('/order')}>PROCEED TO CHECKOUT</button>
        </div>

        <div className="cart-promocode">
          <div>
            <p>If you have a promo code, Enter it here</p>
            <div className='cart-promocode-input'>
              <input
                type="text"
                placeholder='promo code'
                value={promoInput}
                onChange={(e)=>setPromoInput(e.target.value.trim())}
                disabled={applying}
              />
              <button onClick={applyPromo} disabled={applying}>
                {applying ? 'Applying...' : 'Submit'}
              </button>
            </div>
            {appliedPromo && (
              <div style={{marginTop:10}}>
                <small>Applied: <b>{appliedPromo.code}</b> — ₹{appliedPromo.amount} off <button onClick={()=>setAppliedPromo(null)}>Remove</button></small>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart
