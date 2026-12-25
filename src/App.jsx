import React, { useState, useEffect } from 'react'
import Nav_bar from './components/Nav_bar'
import Approutes from './routes/Approutes'
import Mainsection from './components/Mainsection'
import Trendsection from './components/Trendsection'

export default function App() {   
  return (
    <div>
      <Approutes />
      <Nav_bar />
      <Mainsection/>
      <Trendsection/>
    </div>
  )
}
