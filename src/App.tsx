import { LiaBriefcaseMedicalSolid } from "react-icons/lia";
import "./App.css";
import {
  DataCard,
  EarthquakeMetrics,
  Filter,
  Map,
  Relief,
  SearchBar,
} from "./components/molecules";
import { DashboardWrapper } from "./components/templates";
import { FiActivity } from "react-icons/fi";
import { GoQuestion } from "react-icons/go";

const topData = [
  {
    title: "People Rescued",
    icon: <LiaBriefcaseMedicalSolid />,
    amount: 350,
  },
  {
    title: "Total Earthuake Occurance",
    icon: <FiActivity />,
    amount: 17,
  },
  {
    title: "Latest Magnitude",
    icon: <FiActivity />,
    amount: 6.1,
  },
  {
    title: "Total Relief Sent (Tons)",
    icon: <GoQuestion />,
    amount: 3,
  },
];

function App() {
  return (
    <DashboardWrapper>
      <div className="flex flex-col gap-8">
        <h1 className="font-bold text-2xl">Relief Updates</h1>

        <div className="flex gap-2 md:flex-row justify-between flex-col md:items-center">
          <Filter />
          <SearchBar />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {topData.map((item, index) => (
            <div key={index} className="flex-1">
              <DataCard {...item} />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1  gap-8">
            <EarthquakeMetrics />
            <Relief />
          </div>
          <div className="cols-span-1 lg:col-span-3 min-h-[400px]">
            <Map />
          </div>
        </div>
      </div>
    </DashboardWrapper>
  );
}

export default App;
