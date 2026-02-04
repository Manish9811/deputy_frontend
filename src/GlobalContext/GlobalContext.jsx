import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { createContext } from 'react'
import { backendUrl } from '..';

export const Context = createContext()

export const GlobalContext = ({ children }) => {
    const [isLogin, setIsLogin] = useState(false);
    const [buttonDisabled, setButtonDisabled] = useState(false)
    const [isPageLoading, setIsPageLoading] = useState(true);
    const [loginUserData, setUserData] = useState();
    const [clockAuthData, setClockAuthData] = useState();


   

    useEffect(() => {
        setIsPageLoading(true)

        async function checkLogin() {

            try {
                const loginCheck = await axios.get(`${backendUrl}/api/auth/isUserLogin`, { withCredentials: true });
                const userData = loginCheck.data.message
                setUserData(userData)
                setIsLogin(true);
                setIsPageLoading(false)
                return

            }
            catch (e) {
                setIsLogin(false);
                setIsPageLoading(false)

            }
        }

        checkLogin()

    }, [])


    useEffect(() => {

        async function getClockAuthData() {
            try {
                const data = await axios.get(`${backendUrl}/api/auth/getClockAuthData`, { withCredentials: true });
                console.log(data.data.message[0])
                setClockAuthData(data?.data.message[0])

            }
            catch (e) {
                console.log(e)
            }

        }
        getClockAuthData()



    }, [])


    return (
        <Context.Provider value={{ isLogin, setIsLogin, buttonDisabled, setButtonDisabled, isPageLoading, setIsPageLoading, loginUserData, setUserData,clockAuthData, setClockAuthData }}>
            {children}
        </Context.Provider>
    )
}

