import React, { useMemo, useState } from "react";

export default function Register() {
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

  const validateBase = () => {
    const e = {};

    if (!form.fullName.trim()) e.fullName = "Full name is required";
    if (!form.companyName.trim()) e.companyName = "Company name is required";

    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Enter a valid email";

    if (!form.password) e.password = "Password is required";
    else if (form.password.length < 6) e.password = "Min 6 characters";

    if (!form.confirmPassword) e.confirmPassword = "Confirm your password";
    else if (form.password !== form.confirmPassword)
      e.confirmPassword = "Passwords do not match";

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const baseOk = useMemo(() => {
    return (
      form.fullName.trim() &&
      form.companyName.trim() &&
      /^\S+@\S+\.\S+$/.test(form.email) &&
      form.password.length >= 6 &&
      form.password === form.confirmPassword
    );
  }, [form]);

  const sendOtp = (e) => {
    e.preventDefault();
    const ok = validateBase();
    if (!ok) return;

    // TODO: call your API to send OTP here
    console.log("Send OTP to:", form.email);

    setOtpSent(true);
  };

  const handleRegister = (e) => {
    e.preventDefault();

    const ok = validateBase();
    if (!ok) return;

    if (!otpSent) {
      setErrors((p) => ({ ...p, otp: "Please send OTP first" }));
      return;
    }

    if (!form.otp || form.otp.length !== 6) {
      setErrors((p) => ({ ...p, otp: "Enter 6-digit OTP" }));
      return;
    }

    setErrors({});

    // TODO: verify OTP + register via API
    console.log("Register submit:", form);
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

          {/* Send OTP button */}
          <button
            onClick={sendOtp}
            type="button"
            disabled={!baseOk}
            className={`w-full rounded-xl py-2.5 font-medium transition ${
              baseOk
                ? "bg-gray-900 text-white hover:bg-black"
                : "bg-gray-200 text-gray-500 cursor-not-allowed"
            }`}
          >
            {otpSent ? "OTP Sent ✅" : "Send OTP"}
          </button>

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
            type="submit"
            className="w-full rounded-xl bg-blue-600 text-white py-2.5 font-medium hover:bg-blue-700 transition"
          >
            Create account
          </button>
        </form>
      </div>
    </div>
  );
}
