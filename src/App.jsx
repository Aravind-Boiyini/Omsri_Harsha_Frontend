import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Navbar from './Components/Common/Navbar'
import AboutUs from './Components/AboutUs'
import Footer from './Components/Common/Footer'
import Properties from './Components/Properties'
import {BrowserRouter, Routes, Route} from "react-router-dom"
import Home from './Components/Home'
import Contact from './Components/Contact'
import Gallery from './Components/Gallery'
import ScrollToTop from './Components/ScrollToTop'


function App() {


  return (
    <>
      <div>
       
        {/* <Footer /> */}
        {/* <AboutUs />
        <Properties /> */}

        <BrowserRouter>
        <ScrollToTop />
         <Navbar />
        <Routes>
          <Route path="/" element={<Home />}/>
          <Route path="/about" element={<AboutUs />}/>
          <Route path="/properties" element={<Properties />}/>
          <Route path="/gallery" element={<Gallery />}/>
          <Route path="/contact" element={<Contact />}/>
          <Route path="/home" element={<Home />}/>
        </Routes>
         <Footer />
        </BrowserRouter>

        

        

        
      </div>
    </>
  )
}

export default App
