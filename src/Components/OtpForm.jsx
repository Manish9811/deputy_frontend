import axios from "axios";
import { useState } from "react";
import { toast } from "react-toastify";
import { backendUrl } from "..";

export default function OtpForm({changeStatus,data}) {
  const [otp, setOtp] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", { otp });
  };

  const checkOtp = async () => {

    console.log(data)

    try{
      console.log(otp)
      const checkOtp = await axios.post(`${backendUrl}/api/shifts/verifyUser`,{
        token : otp , email : data.email
      },{withCredentials:true});

      try{
      const clockIn = await axios.post(`${backendUrl}/api/shifts/clockIn`,{
        clockInAt : Date.now(), userName : data.userName, userId : data.userId
      },{withCredentials:true});

      toast.success("clock in success");
      changeStatus(false)
    }
      catch(e)
      {
        console.log(e.response)
      }
      
    }
    catch(e){
      toast.error("otp not match try again")
    }
  }

  return (
    <div className="relative min-h-200 bg-gray-200 flex items-center justify-center">
      {/* Background content */}
      <div className="w-50 h-50 bg-gradient-to-r from-green-100 to-green-200"></div>

      {/* Centered Absolute Form */}
      <form
        onSubmit={handleSubmit}
        className="absolute top-40 left-1/2 transform -translate-x-1/2 -translate-y-1/2 
                   bg-white p-8 rounded-2xl shadow-lg w-full max-w-sm"
      >
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          we sent otp to your email address please input here
        </h2>

      

        {/* Password */}
        <div className="mb-4">
          <label className="block text-gray-600 mb-1">Password</label>
          <input
            type="password"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            required
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
            placeholder="Enter your OTP"
          />
        </div>

        {/* Submit Button */}
        <button
        onClick={checkOtp}
          type="submit"
          className="w-full bg-green-500 hover:bg-green-600 text-white py-2.5 rounded-lg font-semibold shadow transition"
        >
          Sign In
        </button>

        <button onClick={()=>changeStatus(false)}
          type="submit"
          className="w-full bg-red-500 hover:bg-red-600 text-white py-2.5 rounded-lg font-semibold shadow transition mt-2"
        >
          Cancel
        </button>
      </form>
    </div>
  );
}
