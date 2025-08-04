import { RxCross1 } from "react-icons/rx";

type option = {
  value: string;
  label: string;
};
type InputProps = {
  options?: option[];
  label?: string;
  value?: string;
  onChange?: (value: string) => void;
  clear?: () => void;
};

const FilterDropdown = ({
  options,
  label,
  value,
  onChange,
  clear,
}: InputProps) => {
  return (
    <div
      className={`border-[#181D27] border px-2 flex justify-center rounded-lg ${
        value != ""
          ? "bg-[#5505D940] text-[#5505D9] border border-[#5505D9]"
          : "bg-white text-black"
      }`}
    >
      {value != "" ? (
        <div
          className="flex gap-2 items-center text-xs cursor-pointer text-[#5505D9] hover:text-[#5505D9]"
          onClick={clear}
        >
          {value}
          <RxCross1 />
        </div>
      ) : (
        <select
          className="h-[32px] rounded-md outline-none text-xs "
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
        >
          <option value="" disabled selected>
            {label || "Select an option"}
          </option>
          {options?.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      )}
    </div>
  );
};

export { FilterDropdown };
