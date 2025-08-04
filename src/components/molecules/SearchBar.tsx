import { FiDownload } from "react-icons/fi";
import { Button, Input } from "../atoms";

const SearchBar = () => {
  return (
    <div className="flex gap-2 w-full md:w-auto">
      <Input placeholder="Search..." />
      <Button>
        <FiDownload />
      </Button>
    </div>
  );
};

export { SearchBar };
