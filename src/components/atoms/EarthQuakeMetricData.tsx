type EarthquakeMetricsCardProps = {
  location: string;
  time: string;
  magnitude: number;
  depth: number;
  distance: number;
};

const EarthquakeMetricsCard = ({
  location,
  time,
  magnitude,
  depth,
  distance,
}: EarthquakeMetricsCardProps) => {
  return (
    <div className="flex flex-col gap-4 border-t border-[#F5F5F5] pt-4">
      <div className="flex justify-between gap-4">
        <div>
          <div className="font-bold text-sm">{location}</div>
          <div className="text-xs text-gray-500">{time}</div>
        </div>
        <div className="bg-[#B22421] font-bold text-sm h-[22px] px-2 rounded text-white">
          {magnitude}
        </div>
      </div>

      <div className="flex gap-4 text-xs">
        <div className="font-semibold">
          {depth} Mi
          <div className="text-gray-500 font-normal">Distanced</div>
        </div>
        <div className="font-semibold">
          {distance} Mi
          <div className="text-gray-500 font-normal">Depth</div>
        </div>
      </div>
    </div>
  );
};

export { EarthquakeMetricsCard };
