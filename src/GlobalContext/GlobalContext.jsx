import React, { useState } from 'react'
import { createContext } from 'react'

export const Context = createContext()

export const GlobalContext = ({ children }) => {
    const [isLogin, setIsLogin] = useState(false);
    const [buttonDisabled, setButtonDisabled] = useState(false)
    return (
        <Context.Provider value={{ isLogin, setIsLogin, buttonDisabled, setButtonDisabled }}>
            {children}
        </Context.Provider>
    )
}

