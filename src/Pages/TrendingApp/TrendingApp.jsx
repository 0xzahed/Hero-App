import React, { useState } from "react";
import downloadLogo from "../../assets/AppImage/icon-downloads.png";
import rating from "../../assets/AppImage/icon-ratings.png";
import { Link, NavLink, useNavigate } from "react-router-dom";
import Loading from "../../Components/Loading/Loading";

const TrendingApp = ({ appData }) => {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  console.log(appData);
  const formatDownloads = (num) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + "M";
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + "K";
    } else {
      return num.toString();
    }
  };
  const handleClick = (e, appId) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      navigate(`/appdetails/${appId}`);
    }, 500);
  };
  return (
    <div className="w-11/12 flex flex-col justify-center items-center mx-auto mt-20">
      <h1 className="font-bold text-5xl">Trending Apps</h1>
      <p className="text-xl font-normal text-[#627382] mt-4 mb-10">
        Explore All Trending Apps on the Market developed by us
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 justify-center gap-6 mx-auto">
        {appData.slice(0, 8).map((app) => (
          <Link to={`/appdetails/${app.id}`} onClick={(e) => handleClick(e, app.id)}>
            <div
              key={app.id}
              className="card bg-base-100 shadow-sm h-[435px] w-[348px]"
            >
              <figure>
                <img
                  className="rounded-4xl p-4 w-fit h-[316px]"
                  src={app.image}
                  alt={app.title}
                />
              </figure>
              <div className="card-body">
                <h2 className="card-title">{app.title}</h2>
                <div className="card-actions justify-between">
                  <div className="bg-[#F1F5E8] text-[#00D390] badge p-2">
                    <img
                      src={downloadLogo}
                      alt="Downloads"
                      className="w-4 h-4"
                    />
                    {formatDownloads(app.downloads)}
                  </div>
                  <div className="bg-[#FFF0E1] text-[#FF8811] badge p-2">
                    <img className="h-4 w-4" src={rating} alt="" />
                    {app.ratingAvg}
                  </div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className=" p-10  ">
        <NavLink
          to={"/app"}
          className="btn bg-gradient-to-r from-[#632EE3] to-[#9F62F2] p-6 rounded-lg text-white"
          onClick={() => setIsLoading(true)}
        >
          Show All
        </NavLink>
      </div>
      {isLoading && <Loading></Loading>}
    </div>
  );
};

export default TrendingApp;

