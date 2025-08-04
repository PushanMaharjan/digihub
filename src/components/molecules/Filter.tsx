import { useState } from "react";
import { FilterDropdown } from "../atoms";
import { VscSettings } from "react-icons/vsc";

const LocationData = [
  { value: "California", label: "California" },
  { value: "Japan", label: "Japan" },
];

const DayData = [
  { value: "Today", label: "Today" },
  { value: "Yesterday", label: "Yesterday" },
  { value: "Last 7 Days", label: "Last 7 Days" },
];

const Filter = () => {
  const [showfilter, setShowFilter] = useState(false);

  const [filterValue, setFilterValue] = useState({ location: "", day: "" });

  return (
    <div className="flex gap-4">
      <div
        onClick={() => setShowFilter(!showfilter)}
        className={
          "border-[#181D27] flex gap-2 h-[34px] rounded-md text-xs border justify-center items-center px-2 cursor-pointer hover:bg-[#181D27] hover:text-white" +
          (showfilter ? " bg-[#181D27] text-white" : " bg-white text-black")
        }
      >
        <VscSettings className="text-lg" />
        <span>Filter</span>
      </div>
      {showfilter && (
        <div className="flex gap-4">
          <FilterDropdown
            label="Location"
            options={LocationData}
            value={filterValue.location}
            clear={() => setFilterValue({ ...filterValue, location: "" })}
            onChange={(value: string) =>
              setFilterValue({ ...filterValue, location: value })
            }
          />
          <FilterDropdown
            label="Day"
            options={DayData}
            value={filterValue.day}
            clear={() => setFilterValue({ ...filterValue, day: "" })}
            onChange={(value: string) =>
              setFilterValue({ ...filterValue, day: value })
            }
          />
        </div>
      )}
    </div>
  );
};

export { Filter };
