import React from "react";

interface ProgressBarProps {
  progress: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ progress }) => {
  const safeProgress = Math.min(Math.max(progress, 0), 100);

  return (
    <div className="w-full">
      <div className="flex gap-2 justify-between text-xs">
        <div className="font-semibold w-[50%]">
          <div className="text-gray-500 font-normal">Relief Delivered</div>
          60% (12 Tons)
        </div>
        <div className="font-semibold w-[50%] text-right">
          <div className="text-gray-500 font-normal">In Progress</div>
          40% (3 Tons)
        </div>
      </div>

      <div className="w-full bg-[#FFBC36] rounded-full h-2 overflow-hidden mt-2">
        <div
          className={`h-full bg-[#43A047] transition-all duration-500`}
          style={{ width: `${safeProgress}%` }}
        ></div>
      </div>
    </div>
  );
};

export { ProgressBar };
