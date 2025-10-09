import React from 'react';
import Banner from '../../Components/Banner/Banner';
import { useLoaderData } from 'react-router-dom';
import TrendingApp from '../TrendingApp/TrendingApp';
// import Apps from '../TrendingApp/Apps';

const Home = () => {
    const appData = useLoaderData();
    console.log(appData);
    return (
        <div>
          <Banner appData={appData}></Banner> 
          {/* <TrendingApp appData={appData}></TrendingApp> */}
          {/* <Apps appData={appData}></Apps> */}
        </div>
    );
};

export default Home;<h3>Home</h3>