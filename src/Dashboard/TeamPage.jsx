import { useContext, useEffect, useState } from "react";
import { backendUrl } from '../index'
import axios from "axios";
import { toast } from "react-toastify";
import { Context } from "../GlobalContext/GlobalContext";
export default function TeamsPage() {
  const [teams, setTeams] = useState([]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const {loginUserData}= useContext(Context)
  const isAdmin = loginUserData.role == "admin"
  const [newMember, setNewMember] = useState({
    name: "",
    email: "",
    role: "",
    rate: "",
  });

  const handleChange = (e) => {
    setNewMember({ ...newMember, [e.target.name]: e.target.value });
  };




  useEffect(() => {
    async function viewTeam() {

      try {
        let data = await axios.get(`${backendUrl}/api/manager/shifts/viewAllWorkers`, { withCredentials: true });
        setTeams(() => [...data.data.message])

      }
      catch (error) {

        toast.error(error.response.data.message?error.response.data.message:"something went wrong")
      }
    }


    viewTeam()
  }, [])
  const addTeam = async () => {


    try {
      const postData = await axios.post(`${backendUrl}/api/manager/invitations`, {
        name: newMember.name, email: newMember.email, role: newMember.role, rate: newMember.rate
      }, { withCredentials: true });
      toast.success("invitation send success")
    }
    catch (e) {

      toast.error(e.response.data.message ? e.response.data.message : "cannot send request to this email")
    }
  }
  console.log(teams)


  return (
    loginUserData.role == "admin" ? <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Teams</h1>
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg shadow transition"
          >
            Add Team
          </button>
        </div>

        {/* Teams List */}
        <div className="divide-y">
          {teams && teams.map((member, i) => {
            console.log(member)

            return (
              <div
                key={i}
                className="flex justify-between items-center py-4"
              >
                <div>
                  <p className="font-medium text-gray-800">{member.name ? member.name : "Name not found"}</p>
                  <p className="text-sm text-gray-500">{member.email}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm px-3 py-1 rounded-full bg-gray-100 text-gray-600">
                    {member.role}
                  </span>
                  <span className="text-sm px-3 py-1 rounded-full bg-gray-100 text-gray-600">
                    {member.rate}
                  </span>
                </div>
              </div>
            )
          }

          )}
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
          <div className="bg-white rounded-2xl shadow-lg w-full max-w-md p-6 relative">
            {/* Close Button */}
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>

            <h2 className="text-xl font-bold text-gray-800 mb-4">
              Add Team Member
            </h2>

            <div className="space-y-4" >
              {/* Full Name */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={newMember.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-400 focus:outline-none"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={newMember.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-400 focus:outline-none"
                />
              </div>

              {/* Role */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Role
                </label>
                <input
                  type="text"
                  name="role"
                  value={newMember.role}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-400 focus:outline-none"
                />
              </div>

              {/* Rate */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Rate
                </label>
                <input
                  type="text"
                  name="rate"
                  value={newMember.rate}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-400 focus:outline-none"
                />
              </div>

              {/* Buttons */}
              <div className="flex justify-end gap-4 pt-4 border-t">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-lg border text-gray-600 hover:bg-gray-100 transition"
                >
                  Cancel
                </button>
                <button onClick={addTeam}
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-green-500 hover:bg-green-600 text-white font-semibold shadow transition"
                >
                  Add Member
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>:' You cannot access this page.....'
  )
}
