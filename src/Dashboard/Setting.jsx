import { useContext, useState } from "react";
import { Context } from "../GlobalContext/GlobalContext";
import axios from "axios";
import { backendUrl } from "..";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function Setting() {
  const nav = useNavigate()
    const {loginUserData} = useContext(Context);
    const {clockAuthData} = useContext(Context)

    console.log(loginUserData)
  const [user, setUser] = useState({
    name: "John Doe",
    email: "john.doe@example.com",
    role: "Employee",
    department: "Operations",
    phone: "+1 234 567 890",
  });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Updated User:", user);
  };

  const logout = () => {
    try{

      axios.get(`${backendUrl}/api/auth/logout`, {withCredentials:true})

      toast.success("logout success");
      nav('/login');


    }
    catch(error){
      toast.error("failed to logout");
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-lg p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-800">Account Settings</h1>
          <p className="text-gray-500 text-sm">
            Manage your personal information
          </p>
        </div>

        {/* Profile Info */}
        <div className="flex items-center gap-4 mb-8">
          <div className="w-16 h-16 rounded-full bg-green-500 flex items-center justify-center text-white text-xl font-semibold">
            {loginUserData.name}
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-800">
              {loginUserData.name}
            </h2>
            <p className="text-sm text-gray-500">{loginUserData.role}</p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={loginUserData.name}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-400 focus:outline-none"
              />
            </div>

            {/* Email (readonly) */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Email
              </label>
              <input
                type="email"
                value={loginUserData.email}
                disabled
                className="w-full px-4 py-2 border rounded-lg bg-gray-100 text-gray-500 cursor-not-allowed"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Phone
              </label>
              <input
                type="text"
                name="phone"
                value={'not found'}
                onChange={handleChange}
                disabled
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-400 focus:outline-none cursor-not-allowed"
              />
            </div>

            {/* Department */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Department
              </label>
              <input
                type="text"
                name="department"
                value={loginUserData.workLocation}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-400 focus:outline-none"
              />
            </div>

             <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Clock Controller Page Email
              </label>
              <input
                type="text"
                name="department"
                value={clockAuthData?.email}
                onChange={handleChange}
                disabled
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-400 focus:outline-none cursor-not-allowed"
              />
            </div>

             <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Clock Controller Page Password
              </label>
              <input
                type="text"
                name="department"
                value={clockAuthData?.password}
                onChange={handleChange}
                disabled
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-400 focus:outline-none cursor-not-allowed"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-4 pt-6 border-t">
            <button
              type="button"
              className="px-6 py-2 rounded-lg border text-gray-600 hover:bg-gray-100 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 rounded-lg bg-green-500 hover:bg-green-600 text-white font-semibold shadow transition"
            >
              Save Changes
            </button>

            <button
              type="submit"
              onClick={logout}
              className="px-6 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white font-semibold shadow transition"
            >
              Logout
            </button>
          </div>
          
        </form>
      </div>
    </div>
  );
}
