import { IoIosSearch } from "react-icons/io";

type InputProps = {
  placeholder?: string;
};

const Input = ({ placeholder }: InputProps) => {
  return (
    <div className="flex flex-1 border border-[#D5D7DA] items-center px-2 gap-2 rounded-sm">
      <IoIosSearch />
      <input
        type="text"
        placeholder={placeholder}
        className="h-[32px] border-gray-300 rounded-md outline-none text-xs"
      />
    </div>
  );
};

export { Input };
