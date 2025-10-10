import React, { useState, useMemo } from "react";
import { Link, useLoaderData, useNavigate } from "react-router-dom";
import downloadLogo from "../../assets/AppImage/icon-downloads.png";
import rating from "../../assets/AppImage/icon-ratings.png";
import Loading from "../../Components/Loading/Loading";

const AllApp = () => {
  const appData = useLoaderData();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(false);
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

  // Filter apps for search
  const filteredApps = useMemo(() => {
    if (!searchTerm.trim()) return appData;
    return appData.filter(app => 
      app.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.companyName.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [appData, searchTerm]);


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
      <h1 className="font-bold text-5xl">Our All Applications</h1>
      <p className="text-xl font-normal text-[#627382] mt-4 mb-10">
        Explore All Apps on the Market developed by us. We code for Millions
      </p>

      {/* Search Section */}
      <div className=" w-9/12 mb-8">
        <div className="flex justify-between items-center mb-6">
          <p className="text-lg font-semibold text-gray-700">
            ({filteredApps.length}) Apps Found
          </p>
          <label className="input input-bordered flex items-center gap-2 w-80">
            <svg className="h-4 w-4 opacity-70" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
              <g
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeWidth="2.5"
                fill="none"
                stroke="currentColor"
              >
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.3-4.3"></path>
              </g>
            </svg>
            <input 
              type="search" 
              placeholder="Search Apps" 
              className="grow"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </label>
        </div>
      </div>

      {/*  Not Found Message */}
      {filteredApps.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 justify-center gap-6 mx-auto">
          {filteredApps.map((app) => (
          <Link 
            to={`/appdetails/${app.id}`}
            onClick={(e) => handleClick(e, app.id)}
          >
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
      ) : (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="text-center">
            <div className="text-6xl mb-4">🔍</div>
            <h2 className="text-2xl font-bold text-gray-700 mb-2">No Apps Found</h2>
            <p className="text-gray-500 mb-4">
              No apps match your search term "{searchTerm}"
            </p>
            <button 
              onClick={() => setSearchTerm("")}
              className="btn btn-primary"
            >
              Clear Search
            </button>
          </div>
        </div>
      )}
      {isLoading && <Loading />}
    </div>
  );
};

export default AllApp;
