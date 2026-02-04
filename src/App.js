import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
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
import Setting from './Dashboard/Setting';
import ClockAuthPage from './Dashboard/ClockAuthPage';
import TeamsPage from './Dashboard/TeamPage';
import CreatePassword from './Dashboard/CreatePassword';

function App() {
  const { isPageLoading } = useContext(Context)

  return (

    <>
      {!isPageLoading ? <>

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

                <Route exact path="/" element={<Home />} />
                <Route exact path="/workingHours" element={<WorkingHours />} />
                <Route exact path="/schedule" element={<Schedule />} />
                <Route exact path="/setting" element={<Setting />} />
                <Route exact path="/clockAuth" element={<ClockAuthPage />} />
                <Route exact path="/team" element={<TeamsPage />} />
                <Route exact path="/activateAccount" element={<CreatePassword />} />




              </Route>
            </Route>
          </Routes>
        </BrowserRouter>
      </> : "Please wait..."}
      <ToastContainer />


    </>
  );
}

export default App;
