// // import React, { useContext, useState } from 'react'
// // import './LoginPopup.css'
// // import { assets } from '../../assets/assets'
// // import { StoreContext } from '../../Context/StoreContext'
// // import axios from 'axios'
// // import { toast } from 'react-toastify'

// // const LoginPopup = ({ setShowLogin }) => {

// //     const { setToken, url,loadCartData } = useContext(StoreContext)
// //     const [currState, setCurrState] = useState("Sign Up");

// //     const [data, setData] = useState({
// //         name: "",
// //         email: "",
// //         password: ""
// //     })

// //     const onChangeHandler = (event) => {
// //         const name = event.target.name
// //         const value = event.target.value
// //         setData(data => ({ ...data, [name]: value }))
// //     }

// //     const onLogin = async (e) => {
// //         e.preventDefault()

// //         let new_url = url;
// //         if (currState === "Login") {
// //             new_url += "/api/user/login";
// //         }
// //         else {
// //             new_url += "/api/user/register"
// //         }
// //         const response = await axios.post(new_url, data);
// //         if (response.data.success) {
// //             setToken(response.data.token)
// //             localStorage.setItem("token", response.data.token)
// //             loadCartData({token:response.data.token})
// //             setShowLogin(false)
// //         }
// //         else {
// //             toast.error(response.data.message)
// //         }
// //     }

// //     return (
// //         <div className='login-popup'>
// //             <form onSubmit={onLogin} className="login-popup-container">
// //                 <div className="login-popup-title">
// //                     <h2>{currState}</h2> <img onClick={() => setShowLogin(false)} src={assets.cross_icon} alt="" />
// //                 </div>
// //                 <div className="login-popup-inputs">
// //                     {currState === "Sign Up" ? <input name='name' onChange={onChangeHandler} value={data.name} type="text" placeholder='Your name' required /> : <></>}
// //                     <input name='email' onChange={onChangeHandler} value={data.email} type="email" placeholder='Your email' />
// //                     <input name='password' onChange={onChangeHandler} value={data.password} type="password" placeholder='Password' required />
// //                 </div>
// //                 <button>{currState === "Login" ? "Login" : "Create account"}</button>
// //                 <div className="login-popup-condition">
// //                     <input type="checkbox" name="" id="" required/>
// //                     <p>By continuing, i agree to the terms of use & privacy policy.</p>
// //                 </div>
// //                 {currState === "Login"
// //                     ? <p>Create a new account? <span onClick={() => setCurrState('Sign Up')}>Click here</span></p>
// //                     : <p>Already have an account? <span onClick={() => setCurrState('Login')}>Login here</span></p>
// //                 }
// //             </form>
// //         </div>
// //     )
// // }

// // export default LoginPopup


// import React, { useContext, useState } from 'react'
// import './LoginPopup.css'
// import { assets } from '../../assets/assets'
// import { StoreContext } from '../../Context/StoreContext'
// import axios from 'axios'
// import { toast } from 'react-toastify'

// const LoginPopup = ({ setShowLogin }) => {

//     const { setToken, url, loadCartData } = useContext(StoreContext)
//     const [currState, setCurrState] = useState("Sign Up");

//     const [data, setData] = useState({
//         name: "",
//         email: "",
//         password: ""
//     })

//     // ✅ New states for OTP system
//     const [otpSent, setOtpSent] = useState(false);
//     const [otp, setOtp] = useState("");
//     const [otpVerified, setOtpVerified] = useState(false);
//     const [loading, setLoading] = useState(false);

//     const onChangeHandler = (event) => {
//         const name = event.target.name
//         const value = event.target.value
//         setData(prev => ({ ...prev, [name]: value }))
//     }

//     // ✅ Step 1: Send OTP to user's email
//     const sendOtp = async () => {
//         if (!data.email) return toast.error("Please enter email first");
//         try {
//             setLoading(true);
//             const response = await axios.post(`${url}/api/otp/send`, { email: data.email });
//             if (response.data.success) {
//                 setOtpSent(true);
//                 toast.success("OTP sent to your email!");
//             } else {
//                 toast.error(response.data.message);
//             }
//         } catch (error) {
//             toast.error("Error sending OTP");
//         } finally {
//             setLoading(false);
//         }
//     };

//     // ✅ Step 2: Verify OTP entered by user
//     const verifyOtp = async () => {
//         if (!otp) return toast.error("Enter the OTP first");
//         try {
//             setLoading(true);
//             const response = await axios.post(`${url}/api/otp/verify`, { email: data.email, otp });
//             if (response.data.success) {
//                 setOtpVerified(true);
//                 toast.success("OTP verified successfully!");
//             } else {
//                 toast.error(response.data.message);
//             }
//         } catch (error) {
//             toast.error("Invalid or expired OTP");
//         } finally {
//             setLoading(false);
//         }
//     };

//     // ✅ Step 3: Register/Login
//     const onLogin = async (e) => {
//         e.preventDefault();
//         let new_url = url;

//         if (currState === "Login") {
//             new_url += "/api/user/login";
//         } else {
//             if (!otpVerified) {
//                 toast.error("Please verify your email before signup");
//                 return;
//             }
//             new_url += "/api/user/register";
//         }

//         try {
//             const response = await axios.post(new_url, data);
//             if (response.data.success) {
//                 setToken(response.data.token);
//                 localStorage.setItem("token", response.data.token);
//                 loadCartData({ token: response.data.token });
//                 setShowLogin(false);
//             } else {
//                 toast.error(response.data.message);
//             }
//         } catch (err) {
//             toast.error("Something went wrong");
//         }
//     };

//     return (
//         <div className='login-popup'>
//             <form onSubmit={onLogin} className="login-popup-container">
//                 <div className="login-popup-title">
//                     <h2>{currState}</h2>
//                     <img onClick={() => setShowLogin(false)} src={assets.cross_icon} alt="" />
//                 </div>

//                 <div className="login-popup-inputs">
//                     {currState === "Sign Up" &&
//                         <input
//                             name='name'
//                             onChange={onChangeHandler}
//                             value={data.name}
//                             type="text"
//                             placeholder='Your name'
//                             required
//                         />}
//                     <input
//                         name='email'
//                         onChange={onChangeHandler}
//                         value={data.email}
//                         type="email"
//                         placeholder='Your email'
//                         required
//                     />
//                     <input
//                         name='password'
//                         onChange={onChangeHandler}
//                         value={data.password}
//                         type="password"
//                         placeholder='Password'
//                         required
//                     />

//                     {/* ✅ OTP section (only in Sign Up mode) */}
//                     {currState === "Sign Up" && (
//                         <div className="otp-section">
//                             {!otpSent ? (
//                                 <button
//                                     type="button"
//                                     onClick={sendOtp}
//                                     disabled={loading}
//                                     className='otp-btn'>
//                                     {loading ? "Sending..." : "Generate OTP"}
//                                 </button>
//                             ) : (
//                                 <>
//                                     <input
//                                         type="text"
//                                         placeholder="Enter OTP"
//                                         value={otp}
//                                         onChange={(e) => setOtp(e.target.value)}
//                                     />
//                                     <button
//                                         type="button"
//                                         onClick={verifyOtp}
//                                         disabled={otpVerified || loading}
//                                         className='otp-btn verify-btn'>
//                                         {otpVerified ? "Verified ✅" : loading ? "Verifying..." : "Verify OTP"}
//                                     </button>
//                                 </>
//                             )}
//                         </div>
//                     )}
//                 </div>

//                 <button type="submit" disabled={currState === "Sign Up" && !otpVerified}>
//                     {currState === "Login" ? "Login" : "Create account"}
//                 </button>

//                 <div className="login-popup-condition">
//                     <input type="checkbox" required />
//                     <p>By continuing, I agree to the terms of use & privacy policy.</p>
//                 </div>

//                 {currState === "Login"
//                     ? <p>Create a new account? <span onClick={() => setCurrState('Sign Up')}>Click here</span></p>
//                     : <p>Already have an account? <span onClick={() => setCurrState('Login')}>Login here</span></p>
//                 }
//             </form>
//         </div>
//     )
// }

// export default LoginPopup


import React, { useContext, useState } from 'react'
import './LoginPopup.css'
import { assets } from '../../assets/assets'
import { StoreContext } from '../../Context/StoreContext'
import axios from 'axios'
import { toast } from 'react-toastify'

const LoginPopup = ({ setShowLogin }) => {
    const { setToken, url, loadCartData } = useContext(StoreContext)
    const [currState, setCurrState] = useState("Sign Up"); // "Sign Up" or "Login"
    const [data, setData] = useState({ name: "", email: "", password: "" })
    const [otpSent, setOtpSent] = useState(false)
    const [otp, setOtp] = useState("")
    const [otpVerified, setOtpVerified] = useState(false)
    const [loading, setLoading] = useState(false)

    const onChangeHandler = (e) => {
        const { name, value } = e.target
        setData(prev => ({ ...prev, [name]: value }))
    }

    // Step 1: Send OTP
    const sendOtp = async () => {
        if (!data.email) return toast.error("Enter email first")
        try {
            setLoading(true)
            const res = await axios.post(`${url}/api/otp/send`, { email: data.email })
            if (res.data.success) {
                setOtpSent(true)
                toast.success("OTP sent to your email!")
            } else {
                toast.error(res.data.message)
            }
        } catch {
            toast.error("Error sending OTP")
        } finally {
            setLoading(false)
        }
    }

    // Step 2: Verify OTP
    const verifyOtp = async () => {
        if (!otp) return toast.error("Enter OTP")
        try {
            setLoading(true)
            // Pass name & password for auto-registration
            const res = await axios.post(`${url}/api/otp/verify`, { email: data.email, otp, name: data.name, password: data.password })
            if (res.data.success) {
                toast.success("OTP verified! You can now login.")
                setOtpVerified(true)
                setCurrState("Login") // ✅ redirect to login after OTP
            } else {
                toast.error(res.data.message)
            }
        } catch {
            toast.error("OTP verification failed")
        } finally {
            setLoading(false)
        }
    }

    // Step 3: Login or Signup (if login)
    const onLogin = async (e) => {
        e.preventDefault()
        if (currState === "Sign Up" && !otpVerified) {
            toast.error("Verify your email first")
            return
        }
        const endpoint = currState === "Login" ? "/api/user/login" : "/api/user/register"
        try {
            const res = await axios.post(url + endpoint, data)
            if (res.data.success) {
                setToken(res.data.token)
                localStorage.setItem("token", res.data.token)
                loadCartData({ token: res.data.token })
                setShowLogin(false)
            } else {
                toast.error(res.data.message)
            }
        } catch {
            toast.error("Something went wrong")
        }
    }

    return (
        <div className='login-popup'>
            <form onSubmit={onLogin} className="login-popup-container">
                <div className="login-popup-title">
                    <h2>{currState}</h2>
                    <img onClick={() => setShowLogin(false)} src={assets.cross_icon} alt="" />
                </div>

                <div className="login-popup-inputs">
                    {currState === "Sign Up" && !otpVerified &&
                        <input name="name" placeholder="Your name" value={data.name} onChange={onChangeHandler} required />
                    }
                    <input name="email" placeholder="Email" value={data.email} onChange={onChangeHandler} required />
                    <input name="password" placeholder="Password" type="password" value={data.password} onChange={onChangeHandler} required />

                    {currState === "Sign Up" && !otpVerified &&
                        <div className="otp-section">
                            {!otpSent ? (
                                <button type="button" className="otp-btn" onClick={sendOtp} disabled={loading}>
                                    {loading ? "Sending..." : "Generate OTP"}
                                </button>
                            ) : (
                                <>
                                    <input type="text" placeholder="Enter OTP" value={otp} onChange={(e) => setOtp(e.target.value)} />
                                    <button type="button" className="otp-btn verify-btn" onClick={verifyOtp} disabled={loading || otpVerified}>
                                        {otpVerified ? "Verified ✅" : loading ? "Verifying..." : "Verify OTP"}
                                    </button>
                                </>
                            )}
                        </div>
                    }
                </div>

                <button type="submit" disabled={currState === "Sign Up" && !otpVerified}>
                    {currState === "Login" ? "Login" : "Create account"}
                </button>

                <div className="login-popup-condition">
                    <input type="checkbox" required />
                    <p>By continuing, I agree to the terms of use & privacy policy.</p>
                </div>

                {currState === "Login" ? (
                    <p>Create a new account? <span onClick={() => { setCurrState("Sign Up"); setOtpSent(false); setOtpVerified(false); }}>Click here</span></p>
                ) : (
                    <p>Already have an account? <span onClick={() => setCurrState("Login")}>Login here</span></p>
                )}
            </form>
        </div>
    )
}

export default LoginPopup
