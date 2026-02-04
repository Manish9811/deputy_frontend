import axios from "axios";
import React, { useContext, useState } from "react";
import { backendUrl } from "..";
import { Context } from "../GlobalContext/GlobalContext";
import { toast } from "react-toastify";
import { Link, useNavigate  } from "react-router-dom";
export default function Login() {
    const nav = useNavigate()
    const [form, setForm] = useState({ email: "", password: "" });
    const { buttonDisabled, setButtonDisabled } = useContext(Context)

    const handleChange = (e) => {
        setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        const userEmail = form.email
        const userPassword = form.password
        setButtonDisabled(true)

        //  calling API here

        try {
            const loginUser = await axios.post(
                `${backendUrl}/api/auth/login`,
                { email: userEmail, password: userPassword },
                {
                    headers: { "Content-Type": "application/json" },
                    withCredentials: true,
                }
            );


            nav('/')


            setButtonDisabled(false)
        }
        catch (e) {
            const errMessage = e.response.data.message
            toast.error(errMessage ? errMessage : "error occured");

            setButtonDisabled(false)
        }

    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
            <div className="w-full max-w-md bg-white rounded-2xl shadow p-6">
                <h1 className="text-2xl font-bold text-gray-900">Login</h1>
                <p className="text-sm text-gray-500 mt-1">Welcome back 👋</p>

                <div className="mt-6 space-y-4">
                    <div>
                        <label className="text-sm font-medium text-gray-700">Email</label>
                        <input
                            disabled={buttonDisabled}
                            name="email"
                            type="email"
                            value={form.email}
                            onChange={handleChange}
                            placeholder="you@email.com"
                            className="mt-1 w-full rounded-xl border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        />
                    </div>

                    <div>
                        <label className="text-sm font-medium text-gray-700">Password</label>
                        <input
                            disabled={buttonDisabled}
                            name="password"
                            type="password"
                            value={form.password}
                            onChange={handleChange}
                            placeholder="••••••••"
                            className="mt-1 w-full rounded-xl border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        />
                    </div>

                    <button
                        onClick={handleSubmit}
                        disabled={buttonDisabled}
                        type="submit"
                        className={`w-full rounded-xl ${buttonDisabled ? "bg-gray-100" : 'bg-blue-600'} ${buttonDisabled ? "text-black" : 'text-white'} py-2.5 font-medium ${!buttonDisabled && 'hover:bg-blue-700'} transition`}
                    >
                        {buttonDisabled ? "please wait...." : "Sign In"}
                    </button>

                    <p className="text-center">Signup as a admin ? <Link to='/register' className="text-blue-400 underline"> Register</Link> </p>  
                </div>
            </div>
        </div>
    );
}
