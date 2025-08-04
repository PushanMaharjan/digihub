import { Card, ProgressBar } from "../atoms";

const Relief = () => {
  return (
    <Card>
      <div className="font-semibold text-lg mb-2">Relief</div>
      <div className="flex flex-col gap-4 border-t border-[#F5F5F5] pt-4">
        <div className="flex justify-between gap-4">
          <ProgressBar progress={60} />
        </div>

        <div className="flex gap-4 text-xs border-t border-[#F5F5F5] pt-4">
          <div className="font-semibold w-[50%]">
            75
            <div className="text-gray-500 font-normal">Rice Sackes</div>
          </div>
          <div className="font-semibold w-[50%]">
            1720
            <div className="text-gray-500 font-normal">Noodles Packages</div>
          </div>
        </div>
        <div className="flex gap-4 text-xs border-t border-[#F5F5F5] pt-4">
          <div className="font-semibold w-[50%]">
            75
            <div className="text-gray-500 font-normal">Rice Sackes</div>
          </div>
          <div className="font-semibold w-[50%]">
            1720
            <div className="text-gray-500 font-normal">Noodles Packages</div>
          </div>
        </div>
      </div>
    </Card>
  );
};

export { Relief };
