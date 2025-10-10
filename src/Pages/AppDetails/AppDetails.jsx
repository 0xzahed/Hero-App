import React, { useState, useEffect } from "react";
import { useLoaderData, useParams, Link } from "react-router-dom";
import Swal from "sweetalert2";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import downloadLogo from "../../assets/AppImage/icon-downloads.png";
import rating from "../../assets/AppImage/icon-ratings.png";
import reviewIcon from "../../assets/AppImage/icon-review.png";
import appErrorImage from "../../assets/AppImage/App-Error.png";

const AppDetails = () => {
  const { id } = useParams();
  const appData = useLoaderData();
  const appId = parseInt(id);

  const singleApp = appData.find((app) => app.id === appId);
  const [installed, setInstalled] = useState(false);
  
  useEffect(() => {
    if (singleApp) {
      const installedApps = JSON.parse(localStorage.getItem('installedApps') || '[]');
      const isInstalled = installedApps.some(app => app.id === appId);
      setInstalled(isInstalled);
    }
  }, [appId, singleApp]);

  // when app not found, show error page
  if (!singleApp) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-4">
        <div className="text-center">
          <img 
            src={appErrorImage} 
            alt="App Not Found" 
            className="w-64 h-64 mb-6 mx-auto"
          />
          <h2 className="text-3xl font-bold text-gray-900 mb-2">OPPS!! APP NOT FOUND</h2>
          <p className="text-lg text-gray-600 mb-6">
            The App you are requesting is not found on our system. please try another apps
          </p>
          <Link to="/app" className="bg-purple-600 hover:bg-purple-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors">
            Go Back!
          </Link>
        </div>
      </div>
    );
  }

  const {
    title,
    image,
    companyName,
    downloads,
    ratingAvg,
    reviews,
    size,
    description,
    ratings,
  } = singleApp;

  // Convert bar chart info
  const chartData = ratings
    ? ratings.map((rating) => ({
        name: rating.name,
        count: rating.count,
      }))
    : [];

  const formatNumber = (num) => {
    if (num >= 1000000000) {
      return (num / 1000000000).toFixed(1) + "B";
    } else if (num >= 1000000) {
      return (num / 1000000).toFixed(0) + "M";
    } else if (num >= 1000) {
      return (num / 1000).toFixed(0) + "K";
    } else {
      return num.toString();
    }
  };

  const handleInstall = () => {
    const installedApps = JSON.parse(localStorage.getItem('installedApps') || '[]');
    if (!installedApps.some(app => app.id === appId)) {
      const appToAdd = {
        id: appId,
        title,
        image,
        companyName,
        downloads,
        ratingAvg,
        size,
        installedAt: new Date().toISOString()
      };
      installedApps.push(appToAdd);
      localStorage.setItem('installedApps', JSON.stringify(installedApps));
    }
    setInstalled(true);

    const Toast = Swal.mixin({
      toast: true,
      position: "top-end",
      showConfirmButton: false,
      timer: 3000,
      timerProgressBar: true,
      didOpen: (toast) => {
        toast.addEventListener("mouseenter", Swal.stopTimer);
        toast.addEventListener("mouseleave", Swal.resumeTimer);
      },
    });

    Toast.fire({
      icon: "success",
      title: `${title} installed successfully!`,
    });
  };

  return (
    <div className="w-11/12 mx-auto p-6 ">
      {/* Header Section */}
      <div className="flex flex-col lg:flex-row md:flex-row gap-6 items-start">
        <div>
          <img
            src={image}
            alt={title}
            className=" h-[350px] w-[350px] rounded-lg"
          />
        </div>

        <div className="flex-1">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{title}</h1>
          <p className="text-gray-600 mb-4 text-xl">
            Developed by{" "}
            <span className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
              {companyName}
            </span>
          </p>
          <div className="border-b-2 border-gray-200 my-5 "></div>
          <div className="flex gap-10 mb-6 ">
            <div className=" flex flex-col items-center gap-2 text-green-600">
              <img src={downloadLogo} alt="Downloads" className="w-10 h-10" />
              <div className="text-sm text-gray-500">Downloads</div>
              <div className="text-4xl font-extrabold text-gray-900">
                {formatNumber(downloads)}
              </div>
            </div>
            <div className="flex flex-col items-center gap-2 text-orange-500">
              <img src={rating} alt="Rating" className="w-10 h-10" />
              <div className="text-sm text-gray-500">Average Ratings</div>
              <div className="text-4xl font-extrabold text-gray-900">
                {ratingAvg}
              </div>
            </div>
            <div className="flex flex-col items-center gap-2 text-purple-600">
              <img src={reviewIcon} alt="Reviews" className="w-10 h-10" />
              <div className="text-sm text-gray-500">Total Reviews</div>
              <div className="text-4xl font-extrabold text-gray-900">
                {formatNumber(reviews)}
              </div>
            </div>
          </div>

          <button
            onClick={handleInstall}
            className={`${
              installed ? "bg-gray-400 cursor-not-allowed" : "bg-[#00D390] hover:bg-purple-600"
            } text-white font-semibold px-6 py-3 rounded-lg mt-7`}
            disabled={installed}
          >
            {installed ? "Installed" : `Install Now (${size} MB)`}
          </button>
        </div>
      </div>

      {/* Ratings Chart */}
      <div className="mt-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Ratings</h2>
        <div className="bg-white p-6 rounded-lg">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={chartData}
              layout="vertical"
              margin={{ top: 20, right: 30, left: 50, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />

              <XAxis
                type="number"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: "#666" }}
              />

              <YAxis
                type="category"
                dataKey="name"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: "#666" }}
                width={80}
              />

              <Tooltip
                contentStyle={{
                  backgroundColor: "#fff",
                  border: "1px solid #e0e0e0",
                  borderRadius: "8px",
                  boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
                }}
              />

              <Bar
                dataKey="count"
                fill="#ff8811"
                radius={[0, 4, 4, 0]}
                barSize={30}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="border-b-2 border-gray-200 my-5 "></div>
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-4">Description</h2>
        <p className="text-gray-700 leading-relaxed text-justify">
          {description}
        </p>
      </div>
    </div>
  );
};

export default AppDetails;
