import React from 'react'
import {Routes, Route} from 'react-router-dom' 
import Shop from "../components/Shop"
import Audio from "../components/Audio"
import Technology from '../components/Technology'
import Fashion from '../components/Fashion'
import Lifestyle from '../components/Lifestyle'
import Register from '../login/register'
import Login from '../login/login'


export default function Approutes() {
    const navRoutes =[
        {path: '/shop', element: <Shop/>},
        {path: '/audio', element: <Audio/>},
        {path: '/technology', element: <Technology/>},
        {path: '/fashion', element: <Fashion/>},
        {path: '/lifestyle', element: <Lifestyle/>},
        {path: '/login', element: <Login/>},
        {path: '/register', element: <Register/>}
        
    ]
  return (
    <Routes>
        {navRoutes.map((route) => (<Route  key={route.path} path = {route.path} element = {route.element}/>) )}
    </Routes>
  )
}