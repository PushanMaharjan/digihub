import { Card, EarthquakeMetricsCard } from "../atoms";

const EarthquakeData = [
  {
    location: "California",
    time: "2023-10-01 12:00",
    magnitude: 5.2,
    depth: 10,
    distance: 50,
  },
  {
    location: "Japan",
    time: "2023-10-02 14:30",
    magnitude: 6.1,
    depth: 20,
    distance: 100,
  },
];

const EarthquakeMetrics = () => {
  return (
    <Card>
      <div className="font-semibold text-lg mb-2">Recent Earthquakes</div>
      <div className="flex flex-col gap-4">
        {EarthquakeData.map((quake, index) => (
          <EarthquakeMetricsCard key={index} {...quake} />
        ))}
      </div>
      <div className="text-[#5505D9] mt-4 w-[65px] text-sm font-semibold cursor-pointer hover:underline">
        View All
      </div>
    </Card>
  );
};

export { EarthquakeMetrics };
