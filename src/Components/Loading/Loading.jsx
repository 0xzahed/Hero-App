import React from "react";

const Loading = () => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="flex flex-col items-center justify-center">
        <span className="loading loading-infinity loading-xl"></span>
        <p className="mt-4 text-lg text-gray-600 font-medium">Loading...</p>
      </div>
    </div>
  );
};

export default Loading;
