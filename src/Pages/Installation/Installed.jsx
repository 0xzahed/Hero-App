import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Swal from 'sweetalert2';
import downloadLogo from "../../assets/AppImage/icon-downloads.png";
import rating from "../../assets/AppImage/icon-ratings.png";
import Loading from "../../Components/Loading/Loading";

const Installed = () => {
    const [installedApps, setInstalledApps] = useState([]);
    const [sortBy, setSortBy] = useState('recent');
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        const apps = JSON.parse(localStorage.getItem('installedApps') || '[]');
        setInstalledApps(apps);
    }, []);

    const formatDownloads = (num) => {
        if (num >= 1000000) return (num / 1000000).toFixed(1) + "M";
        if (num >= 1000) return (num / 1000).toFixed(1) + "K";
        return num.toString();
    };

    const handleUninstall = (appId, appTitle) => {
        const updatedApps = installedApps.filter(app => app.id !== appId);
        localStorage.setItem('installedApps', JSON.stringify(updatedApps));
        setInstalledApps(updatedApps);

        Swal.fire({
            toast: true,
            position: "top-end",
            showConfirmButton: false,
            timer: 2500,
            timerProgressBar: true,
            icon: "success",
            title: `${appTitle} uninstalled successfully!`,
        });
    };

    const getSortedApps = () => {
        const sortedApps = [...installedApps];
        switch (sortBy) {
            case 'downloads-high':
                return sortedApps.sort((a, b) => b.downloads - a.downloads);
            case 'downloads-low':
                return sortedApps.sort((a, b) => a.downloads - b.downloads);
            case 'recent':
            default:
                return sortedApps.sort((a, b) => new Date(b.installedAt) - new Date(a.installedAt));
        }
    };

    const handleLinkClick = (url) => {
        setIsLoading(true);
        setTimeout(() => {
            window.location.href = url;
        }, 500); 
    };

    return (
        <div className="w-11/12 flex flex-col justify-center items-center mx-auto m-20">
            <h1 className="font-bold text-5xl text-center">Your Installed Apps</h1>
            <p className="text-xl font-normal text-[#627382] mt-4 mb-10 text-center">
                Explore All Trending Apps on the Market developed by us
            </p>

            {installedApps.length > 0 ? (
                <>
                    {/* Header */}
                    <div className="w-9/12 mb-8 flex justify-between items-center">
                        <p className="text-lg font-semibold text-gray-700">
                            {installedApps.length} Apps Found
                        </p>
                        <div className="flex items-center gap-2">
                            <span className="text-sm text-gray-600">Sort By:</span>
                            <select
                                className="select select-bordered select-sm"
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                            >
                                <option value="recent">Recently Installed</option>
                                <option value="downloads-high">High to Low</option>
                                <option value="downloads-low">Low to High</option>
                            </select>
                        </div>
                    </div>

                    {/* Cards List */}
                    <div className="w-9/12 space-y-4">
                        {getSortedApps().map((app) => (
                            <div
                                key={app.id}
                                className="flex items-center bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow"
                            >
                                <div 
                                    className="flex-shrink-0 cursor-pointer"
                                    onClick={() => handleLinkClick(`/appdetails/${app.id}`)}
                                >
                                    <img
                                        className="w-16 h-16 rounded-lg object-cover"
                                        src={app.image}
                                        alt={app.title}
                                    />
                                </div>
                                <div className="flex-1 ml-4">
                                    <div 
                                        className="cursor-pointer"
                                        onClick={() => handleLinkClick(`/appdetails/${app.id}`)}
                                    >
                                        <h2 className="text-lg font-semibold text-gray-900 hover:text-purple-600 transition-colors">
                                            {app.title}
                                        </h2>
                                    </div>
                                    <div className="flex items-center gap-4 mt-2">
                                        <div className="flex items-center gap-1 text-[#00D390]">
                                            <img src={downloadLogo} alt="Downloads" className="w-4 h-4" />
                                            <span className="text-sm font-medium">{formatDownloads(app.downloads)}</span>
                                        </div>
                                        <div className="flex items-center gap-1 text-[#FF8811]">
                                            <img className="h-4 w-4" src={rating} alt="" />
                                            <span className="text-sm font-medium">{app.ratingAvg}</span>
                                        </div>
                                        <span className="text-sm text-gray-500">{app.size} MB</span>
                                    </div>
                                </div>
                                <div className="flex-shrink-0">
                                    <button
                                        onClick={() => handleUninstall(app.id, app.title)}
                                        className="bg-[#00D390] hover:bg-green-600 text-white font-semibold px-6 py-2 rounded-lg transition-colors"
                                    >
                                        Uninstall
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </>
            ) : (
                <div className="flex flex-col items-center justify-center py-20">
                    <div className="text-center">
                        <h2 className="text-2xl font-bold text-gray-700 mb-2">No Apps Installed</h2>
                        <p className="text-gray-500 mb-6">
                            You haven't installed any apps yet. Browse our collection and install some apps!
                        </p>
                        <button 
                            className="btn btn-primary"
                            onClick={() => handleLinkClick('/app')}
                        >
                            Browse Apps
                        </button>
                    </div>
                </div>
            )}

            
            {isLoading && <Loading></Loading>}
        </div>
    );
};

export default Installed;
