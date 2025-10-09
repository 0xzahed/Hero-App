import React from 'react';
import Home from '../Home/Home';
import NavBar from '../../Components/Header/NavBar';
import { Outlet } from 'react-router-dom';
import Footer from '../../Components/Footer/Footer';

const Root = () => {
    return (
        <div className='inter'>
            <NavBar></NavBar>
            <Outlet></Outlet>
            {/* <Footer></Footer> */}
        </div>
    );
};

export default Root;