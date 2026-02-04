import axios from "axios";
import { useEffect, useState } from "react";
import { backendUrl } from "..";
import OtpForm from "../Components/OtpForm";
import { toast } from "react-toastify";

// const PEOPLE = [
//   { id: 1, name: "John Doe", email: "john.doe@gmail.com", role: "Employee" },
//   { id: 2, name: "Sarah Smith", email: "sarah.smith@company.com", role: "Manager" },
//   { id: 3, name: "Michael Brown", email: "michael.brown@yahoo.com", role: "HR" },
//   { id: 4, name: "Emma Wilson", email: "emma.wilson@gmail.com", role: "Employee" },
// ];

export default function ClockAuthPage() {
  const [search, setSearch] = useState("");
  const [teams,setTeams] = useState([]);
    const [otpFormDisplay,setOtpFormDisplay] = useState(false);
    const [clockInData,setClockInData] = useState();
    const [allClockInUser,setAllClockInUser] = useState([])


  const filteredPeople = teams.filter((person) =>
    `${person.name} ${person.email}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

   useEffect(() => {
    async function viewTeam()
    {
      let data = await axios.get(`${backendUrl}/api/manager/shifts/viewAllWorkers`,{withCredentials:true});
      setTeams(() => [...data.data.message])

    }

    viewTeam()
  },[])

  const sendOtp = async(data) => {

    // Send otp to use gmail

    try{
      const sendOtp = await axios.post(`${backendUrl}/api/shifts/sendClockInOtp`,{
        userEmail : data.email
      }, {withCredentials:true});
      setClockInData({email : data.email, userName : data.name, userId : data.workerId})
      console.log(sendOtp)
    } 

    catch(e){
      console.log(e)
    }
    console.log(data)
    setOtpFormDisplay(true)
  }

  // get clock in users

  useEffect(() => {
    async function getClockInUsers(){

    }
    getClockInUsers()
  })

   useEffect(() => {
    console.log("ok")
        async function fetchAllClockIn(){
            try{
                const getData = await axios.get(`${backendUrl}/api/shifts/checkClockIn`,{withCredentials:true});
                setAllClockInUser(() => [...getData.data.message])
            }
            catch(e){
                console.log(e)
            }
        }

        fetchAllClockIn()
    },[])

    const clockOut = async (data) => {
       try{
      const clockOut = await axios.post(`${backendUrl}/api/shifts/clockOut`,{
        clockOutAt : Date.now(), userId : data.workerId
      },{withCredentials:true});

      toast.success("clock out success");
    }
      catch(e)
      {
        console.log(e.response)
      }
    }
  return (
    <>
   {otpFormDisplay && <OtpForm changeStatus={setOtpFormDisplay} data={clockInData}/>}
    <div className="min-h-screen bg-gray-100 p-6">
    
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800">People</h1>
          <p className="text-sm text-gray-500">
            Search employees by name or email
          </p>
        </div>

        {/* Search */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="
              w-full px-4 py-2
              border rounded-lg
              focus:outline-none
              focus:ring-2 focus:ring-green-400
            "
          />
        </div>

        {/* List */}
        <div className="divide-y">
          {filteredPeople.length > 0 ? (
            filteredPeople.map((person) => {
              let clockIn = false
             
                allClockInUser.map((user,index)=> {
                  if(user.userId == person.workerId)
                    {
                       clockIn = true
                    }
                })
              
              return(
              
              <div
                key={person.id}
                className="flex items-center justify-between py-4"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-green-500 text-white flex items-center justify-center font-semibold">
                    {person.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">
                      {person.name}
                    </p>
                    <p className="text-sm text-gray-500">
                      {person.email}
                    </p>
                  </div>
                </div>

               <> 
               {clockIn ? <span onClick={()=>clockOut(person)} className={`text-sm px-3 py-1 rounded-full bg-red-100 text-gray-600 cursor-pointer animate-[blink_1s_step-start_infinite]`}>
                  Sign Out
                </span>:

                <span onClick={()=>sendOtp(person)}   className={`text-sm px-3 py-1 rounded-full bg-green-100 text-gray-600 cursor-pointer animate-[blink_1s_step-start_infinite]`}>
                  Sign in
                </span>}

                </>
              </div>
            
            )})

          ) : (
            <p className="text-center text-gray-500 py-8">
              No results found
            </p>
          )}
        </div>
      </div>
    </div>
    </>
  );
}
