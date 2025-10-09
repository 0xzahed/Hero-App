import React from "react";
import { useLoaderData } from "react-router-dom";
import downloadLogo from "../../assets/AppImage/icon-downloads.png";
import rating from "../../assets/AppImage/icon-ratings.png";
const AllApp = () => {
  const appData = useLoaderData();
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

  return (
    <div className="w-11/12 flex flex-col justify-center items-center mx-auto mt-20">
      <h1 className="font-bold text-5xl">Our All Applications</h1>
      <p className="text-xl font-normal text-[#627382] mt-4 mb-10">
        Explore All Apps on the Market developed by us. We code for Millions
      </p>
      <div className="grid grid-cols-4 justify-center gap-6 mx-auto">
        {appData.map((app) => (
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
                  <img src={downloadLogo} alt="Downloads" className="w-4 h-4" />
                  {formatDownloads(app.downloads)}
                </div>
                <div className="bg-[#FFF0E1] text-[#FF8811] badge p-2">
                  <img className="h-4 w-4" src={rating} alt="" />
                  {app.ratingAvg}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllApp;
