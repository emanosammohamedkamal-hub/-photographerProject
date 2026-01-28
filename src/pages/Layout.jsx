import React from 'react'
import Nav from '../components/Nav'
import { Outlet } from 'react-router-dom';
import Footer from '../components/footer';
 
export default function Layout() {
  return (
    <>
   <Nav/>    
    <Outlet/>
    <Footer/>

      
    </>
   )
}

