import React from "react";
import GooglePlay from "../../assets/AppImage/Playstore.png";
import AppStore from "../../assets/AppImage/Appstore.png";
import Hero from "../../assets/AppImage/hero.png";

const Banner = ({ appData = [] }) => {
  const totalDownloads = appData.reduce(
    (acc, app) => acc + (app.downloads || 0),
    0
  );
  const totalReviews = appData.reduce(
    (acc, app) => acc + (app.reviews || 0),
    0
  );
  const formatNumber = (num) => {
    if (!num) return "0";
    if (num >= 1000000000) return (num / 1000000000).toFixed(1) + "B";
    if (num >= 1000000) return (num / 1000000).toFixed(1) + "M";
    if (num >= 1000) return (num / 1000).toFixed(1) + "K";
    return num.toString();
  };

  return (
    <div className="flex flex-col justify-center items-center mt-20 ">
      {/* Hero Section */}
      <h1 className="text-4xl lg:text-7xl md:text-6xl font-bold text-center">
        We Build <br />
        <span className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
          Productive
        </span>{" "}
        Apps
      </h1>
      <p className="text-[#627382] px-5 pt-6 lg:pt-4 md:pt-4 text-center">
        At HERO.IO, we craft innovative apps designed to make everyday life
        simpler, smarter, and more exciting. <br /> Our goal is to turn your
        ideas into digital experiences that truly make an impact.
      </p>
      <div className="flex flex-col sm:flex-row justify-center items-center gap-5 my-10">
        <button
          onClick={() =>
            window.open("https://play.google.com/store/games?hl=en", "_blank")
          }
          className="flex justify-center items-center gap-3 px-6 py-3 border border-gray-200 shadow rounded-lg hover:shadow-md transition"
        >
          <img src={GooglePlay} alt="Google Play" className="w-5 h-5" />
          Google Play
        </button>

        <button
          onClick={() => window.open("https://www.apple.com/store", "_blank")}
          className="flex justify-center items-center gap-3 py-3 px-6 border border-gray-200 shadow rounded-lg hover:shadow-md transition"
        >
          <img src={AppStore} alt="AppStore" className="w-5 h-5" />
          App Store
        </button>
      </div>

      <img className="w-120 lg:w-fit md:w-fit" src={Hero} alt="Hero" />

      {/* info Section */}
      <div className="p-5 bg-gradient-to-r from-[#632EE3] to-[#9F62F2] w-full min-h-[410px] flex flex-col justify-center items-center text-white px-4">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 text-center">
          Trusted By Millions, Built For You
        </h1>
        <div className="flex flex-col md:flex-row gap-10 md:gap-16 text-center">
          <div>
            <p className="text-sm opacity-80 uppercase mb-2">Total Downloads</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold">
              {formatNumber(totalDownloads)}
            </h1>
            <p className="text-xs opacity-70 mt-1">21% More Than Last Month</p>
          </div>
          <div>
            <p className="text-sm opacity-80 uppercase mb-2">Total Reviews</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold">
              {formatNumber(totalReviews)}
            </h1>
            <p className="text-xs opacity-70 mt-1">46% MoreThan Last Month</p>
          </div>
          <div>
            <p className="text-sm opacity-80 uppercase mb-2">Active Apps</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold">
              {appData.length}+
            </h1>
            <p className="text-xs opacity-70 mt-1">31 More Will Launch</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
 