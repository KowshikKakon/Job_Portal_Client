import React from 'react';
import { Outlet } from 'react-router';
import NavBar from '../shared/NavBar';
import Footer from '../shared/Footer';


const RootLayOut = () => {
    return (
        <div className='max-w-7xl mx-auto'>
          <NavBar></NavBar>
            <Outlet></Outlet>
            <Footer></Footer>
        </div>
    );
};

export default RootLayOut;