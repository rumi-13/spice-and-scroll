import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../UI/Navbar';
import Hero from '../UI/Hero';
import About from './About';
import Footer from '../UI/Footer';

const Layout = () => {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <>
      <Navbar />
      {isHome && (
        <>
          <Hero />
          <About />
          <Footer/>
        </>
      )}
      <Outlet />
    </>
  );
};

export default Layout;
