import { Link, Navigate, Outlet, Route, RouterProvider, Routes, createBrowserRouter } from 'react-router-dom';
import { useEffect } from 'react';
// import { useNavigate } from "react-router-dom"

import './App.css';
import Checkout from './components/checkout/Checkout';
import Home from './components/home/Home';
import Login from './components/login/Login';
import { useDispatch, useSelector } from 'react-redux';
import Header from './components/layout/Header';
import Register from './components/register/Register';

import { getuserloader } from './loaders/GetUserLoader';



const App = () => {
  const dispatch = useDispatch()

  const isLogged = useSelector(state => state.auth?.isLogged)
  console.log(isLogged)

  const router = createBrowserRouter([
    {
      path: "/",

      element: [<Header />, <Home />],
      loader: getuserloader(dispatch)
    },
    {
      path: "/checkout",
      element: [<Header />, <Checkout />],
      
    },

    {
      path: "/login",
      element: <Login />
    },

    {
      path: "/register",
      element: <Register />         
    }

  ])




  return (
    // <>

    <RouterProvider router={router} />
    // </>
  )

  // return (
  //   // <Outlet />
  //   <Routes>
  //     <Route path='/' index element={<Home />} />
  //     <Route path='checkout' element={<Checkout />} />
  //     <Route path='/login' element={<Login />} />
  //     <Route path='*' element={<h1>Not Found</h1>} />
  //   </Routes>
  // )

}



export default App;


