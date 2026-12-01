import React from "react";

const Loading = ({ label = "Loading..." }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-3">
      <div className="w-9 h-9 border-4 border-red-600/30 border-t-red-600 rounded-full animate-spin" />
      <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
    </div>
  );
};

export default Loading;