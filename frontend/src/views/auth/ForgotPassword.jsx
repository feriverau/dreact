import { useState } from 'react'
import apiInstance from '../../utils/axios';

function ForgotPassword() {
    const [email, setEmail] = useState("")

    const handleSubmit = async () => {
        try {
            const res = await apiInstance.get(`user/password-reset/${email}/`);
            console.log(res.data);
        } catch (error) {
            console.log(error.response?.data || error.message);
        }
    };
  return (
    <>
        <h1>Forgot Password</h1>
        <input 
            onChange={(e) => setEmail(e.target.value)} 
            type="text" 
            placeholder="Enter Email" 
        />
        <br />
        <br />
        <button onClick={handleSubmit}>Reset Password</button>
    </>
    
  )
}

export default ForgotPassword