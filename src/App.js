import logo from './logo.svg';
import './App.css';
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import { useContext, useEffect } from 'react';
import { Context } from './GlobalContext/GlobalContext';
import Login from './Auth/Login';
import { useNavigate } from 'react-router-dom';
import ProtectedRoute from './GlobalContext/ProtectedRoute';
import { PublicRoute } from './GlobalContext/PublicRoute';
import Home from './Dashboard/Home';
import Register from './Auth/Register';
import Nav from './Nav/Nav';
import AppLayout from './Components/AppLayout';
import WorkingHours from './Dashboard/WorkingHours';
import Schedule from './Dashboard/Schedule';
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const {isLogin} = useContext(Context)

  return (
    <>
    <ToastContainer />
    <BrowserRouter>
        <Routes>
          <Route
          exact
           path="/login"
          element={
          <PublicRoute>
          <Login />
          </PublicRoute>
  }
/>

          <Route
           path="/register"
          element={
          <PublicRoute>
          <Register />
          </PublicRoute>
  }
/>


          {/* Protected routes */}

           <Route element={<ProtectedRoute />}>
            <Route element={<AppLayout />}>

          <Route exact path="/dashboard" element={<Home />} />
          <Route exact path="/workingHours" element={<WorkingHours />} />
          <Route exact path="/schedule" element={<Schedule />} />

          </Route>
        </Route>
        </Routes>
    </BrowserRouter>
    </>
  );
}

export default App;
