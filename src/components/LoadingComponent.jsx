import React from "react";

const LoadingComponent = () => {
  return (
    <div className="flex justify-center items-center h-screen bg-[#1c1d1f]">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-white"></div>
    </div>
  );
};

export default LoadingComponent;
