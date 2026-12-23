import React, { useState, useEffect } from 'react'
import Nav_bar from './components/Nav_bar'
import Approutes from './routes/Approutes'

export default function App() {   
  return (
    <div>
      <Nav_bar />
      <Approutes />
    </div>
  )
}
