import React from 'react'
import Home from './components/Home';
import About from './components/About';
import { BrowserRouter, Route, Router, Routes } from "react-router-dom";
import Navbar from './components/Navbar';
import India from './components/India';
import World from './components/World';
import Visa_Services from './components/Visa_Services';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Sign from './components/Sign';
import Login from './components/Login';
import Dubai from './components/Dubai';
import Thailand from './components/Thailand';
import Srilanka from './components/Srilanka';
import Singapore from './components/Singapore';
import Malaysia from './components/Malaysia';
import Kashmir from './components/place/Kashmir';
import Gulmarg from './components/place/Gulmarg';
import Ladak from './components/place/Ladak';
import Darjeeling from './components/place/Darjeeling';
import Andaman from './components/place/Andaman';
import Rajasthan from './components/place/Rajasthan';
import Kerala from './components/place/Kerala';
import MadhaPradesh from './components/place/MadhaPradesh'
import Himachal from './components/place/Himachal';
import WestBengal from './components/place/WestBengal';
import TamilNadu from './components/place/TamilNadu';
import Dashboard from './components/Dashbord';
import Gujrat from './components/place/Gujrat';
import Arunachal from './components/place/Arunachal';
import Assam from './components/place/Assam';
import Karnatak from './components/place/Karnatak';
import AndhraPradesh from './components/place/AndhraPradesh';
import Nashik from './components/place/Nashik';
import Shimla from './components/place/Shimla';
import Jaipur from './components/place/Jaipur';
import Kolkata from './components/place/Kolkata';
const App = () => {
  return (
    <>
    <BrowserRouter>
      <Navbar></Navbar>
      <Routes>
        <Route path='/Home' element={<Home/>}></Route>
        <Route path='/About' element={<About/>}></Route>
         <Route path='/India' element={<India/>}></Route>
        <Route path='/World' element={<World/>}></Route>
         <Route path='/Visa_Services' element={<Visa_Services/>}></Route>
        <Route path='/Blog' element={<Blog/>}></Route>
        <Route path='/Contact' element={<Contact/>}></Route>
      <Route path='/Sign' element={<Sign/>}></Route>
      <Route path='/Login' element={<Login></Login>}></Route>
      <Route path='/Dubai' element={<Dubai></Dubai>}></Route>
      <Route path='/Thailand' element={<Thailand></Thailand>}></Route>
        <Route path='/Srilanka' element={<Srilanka></Srilanka>}></Route>
<Route path='/Singapore' element={<Singapore></Singapore>}></Route>
<Route path='/Malaysia' element={<Malaysia></Malaysia>}></Route>
<Route path='/Kashmir' element={<Kashmir></Kashmir>}></Route>
<Route path='/Gulmarg' element={<Gulmarg></Gulmarg>}></Route>
<Route path='/Ladak' element={<Ladak></Ladak>}></Route>
<Route path='/Darjeeling' element={<Darjeeling></Darjeeling>}></Route>
<Route path='/Andaman' element={<Andaman></Andaman>}></Route>
<Route path='/Rajasthan' element={<Rajasthan></Rajasthan>}></Route>
<Route path='/Kerala' element={<Kerala></Kerala>}></Route>
<Route path='/MadhaPradesh' element={<MadhaPradesh></MadhaPradesh>}> </Route>
<Route path='/Himachal' element={<Himachal></Himachal>}></Route>
<Route path='/WestBengal' element={<WestBengal></WestBengal>}></Route>
<Route path='/TamilNadu' element={<TamilNadu></TamilNadu>}></Route>
<Route path='/Dashbord' element={<Dashboard></Dashboard>}></Route>
<Route path='/Gujrat' element={<Gujrat></Gujrat>}></Route>
<Route path='/Arunachal' element={<Arunachal/>}></Route>
<Route path='/Assam' element={<Assam></Assam>}></Route>
<Route path='/Karnatak' element={<Karnatak></Karnatak>}></Route>
<Route path='/AndhraPradesh' element={<AndhraPradesh></AndhraPradesh>}></Route>
<Route path='/Nashik' element={<Nashik></Nashik>}></Route>
<Route path='/Shimla' element={<Shimla></Shimla>}></Route>
<Route path='/Jaipur' element={<Jaipur></Jaipur>}></Route>
<Route path='/Kolkata' element={<Kolkata></Kolkata>}></Route>
      </Routes>

    </BrowserRouter>
    </>
  )
}

export default App

