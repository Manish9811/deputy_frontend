import axios from "axios";
import React, { useContext, useMemo, useState } from "react";
import { backendUrl } from "..";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
import { Context } from "../GlobalContext/GlobalContext";
export default function Register() {
  const nav = useNavigate();
  const { buttonDisabled, setButtonDisabled } = useContext(Context)
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    companyName: "",
    password: "",
    confirmPassword: "",
    otp: "",
  });


  const [otpSent, setOtpSent] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  };



  const handleRegister = async (e) => {
    e.preventDefault()
    setButtonDisabled(true);
    if (!form.fullName || !form.email || !form.companyName || !form.password || !form.confirmPassword) {
      setButtonDisabled(false)
      return toast.error("All fields required")
    }

    setErrors({});

    // TODO: verify OTP + register via API


    try {
      const sendDataToServer = await axios.post(`${backendUrl}/api/auth/register`, {
        name: form.fullName, email: form.email, password: form.password, workLocation: form.companyName, userInputOtp: form.otp


      }, { withCredentials: true });
      setOtpSent(true)
      if (sendDataToServer?.data.message == 'Registeration successfull') {
        nav('/login')
        setButtonDisabled(false)
        return toast.success('register success');

      }

      toast.success("Otp send please check your email")
    }
    catch (e) {
      setButtonDisabled(false)

      // console.log(e.response.data.message)
      toast.error(e.response.data.message ? e.response.data.message : "error occured please try again later")
    }

  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow p-6">
        <h1 className="text-2xl font-bold text-gray-900">Create account</h1>
        <p className="text-sm text-gray-500 mt-1">Register to get started</p>

        <form onSubmit={handleRegister} className="mt-6 space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700">Full Name</label>
            <input
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              placeholder="Manish Pokhrel"
              className="mt-1 w-full rounded-xl border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.fullName && (
              <p className="text-sm text-red-600 mt-1">{errors.fullName}</p>
            )}
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">Email</label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@email.com"
              className="mt-1 w-full rounded-xl border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.email && (
              <p className="text-sm text-red-600 mt-1">{errors.email}</p>
            )}
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">
              Company Name
            </label>
            <input
              name="companyName"
              value={form.companyName}
              onChange={handleChange}
              placeholder="Your company"
              className="mt-1 w-full rounded-xl border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.companyName && (
              <p className="text-sm text-red-600 mt-1">{errors.companyName}</p>
            )}
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">Password</label>
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Min 6 characters"
              className="mt-1 w-full rounded-xl border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.password && (
              <p className="text-sm text-red-600 mt-1">{errors.password}</p>
            )}
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">
              Confirm Password
            </label>
            <input
              name="confirmPassword"
              type="password"
              value={form.confirmPassword}
              onChange={handleChange}
              placeholder="Re-type password"
              className="mt-1 w-full rounded-xl border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.confirmPassword && (
              <p className="text-sm text-red-600 mt-1">{errors.confirmPassword}</p>
            )}
          </div>



          {/* OTP field appears only after OTP is sent */}
          {otpSent && (
            <div>
              <label className="text-sm font-medium text-gray-700">OTP</label>
              <input
                name="otp"
                value={form.otp}
                onChange={handleChange}
                placeholder="6-digit code"
                maxLength={6}
                className="mt-1 w-full rounded-xl border border-gray-300 px-4 py-2 text-center tracking-widest focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {errors.otp && (
                <p className="text-sm text-red-600 mt-1">{errors.otp}</p>
              )}
            </div>
          )}

          <button
            disabled={buttonDisabled}
            type="submit"
            className="w-full rounded-xl bg-blue-600 text-white py-2.5 font-medium hover:bg-blue-700 transition"
          >
            {buttonDisabled ? "Please wait ....." : "Create account"}
          </button>

        </form>

        <p className="text-center mt-2">Already with us ? <Link to='/login' className="text-blue-400 underline"> Login here </Link> </p>

      </div>
    </div>
  );
}
