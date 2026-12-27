import { useState } from "react";
import { useNavigate } from "react-router-dom";
import apiInstance from "../../utils/axios";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async () => {
    try {
      await apiInstance.get(`user/password-reset/${email}/`);
      alert("An email has been sent to you.");
    } catch (error) {
      console.log(error.response?.data || error.message);
      alert("Email does not exist");
    }
  };
  return (
    <>
      <h1>Forgot Password</h1>
      <input
        onChange={(e) => setEmail(e.target.value)}
        type="email"
        placeholder="Enter Email"
      />
      <br />
      <br />
      <button onClick={handleSubmit}>Reset Password</button>
    </>
  );
}

export default ForgotPassword;
