import React, { useState, useEffect } from 'react'
import Nav_bar from './components/Nav_bar'
import Approutes from './routes/Approutes'
import Mainsection from './components/Mainsection'
import Tehnicalsection from './components/Tehnicalsection'
import Fashionsection from './components/Fashionsection'
import Fashiontrendsection from './components/Fashiontrendsection'
import Footer from './components/Footer'
import Bottombanner from './components/Bottombanner'

export default function App() {   
  return (
    <div>
      <Nav_bar />
      <Approutes />
      <Mainsection/>
      <Tehnicalsection/>
      <Fashionsection/>
      <Fashiontrendsection/>
      <Bottombanner/>
      <Footer/>
    </div>
  )
}
