import { FiBarChart2, FiHome, FiMap, FiUser } from "react-icons/fi";
import Logo from "../../assets/logo.svg";
import { RxDotsHorizontal } from "react-icons/rx";
import { LuPackageCheck } from "react-icons/lu";
import { PiWrenchFill } from "react-icons/pi";

const Navigation = () => {
  return (
    <div className="flex h-screen bg-[#172554] p-4 flex-col">
      <img src={Logo} alt="Logo" className="w-[32px] mx-auto mb-6" />
      <div className="flex-1 flex flex-col w-full justify-between">
        <div className="flex gap-2 flex-col items-center [&>*]:text-4xl [&>*]:cursor-pointer [&>*]:p-2 [&>*]:text-white [&>*]:hover:bg-[#FFFFFF1A] [&>*]:hover:rounded-sm">
          <FiHome />
          <RxDotsHorizontal />
          <FiMap />
          <FiBarChart2 />
          <LuPackageCheck />
        </div>

        <div className="flex flex-col items-center [&>*]:text-4xl [&>*]:p-2 [&>*]:text-white [&>*]:hover:bg-[#FFFFFF1A] [&>*]:hover:rounded-sm">
          <RxDotsHorizontal />
          <PiWrenchFill />
          <FiUser />
        </div>
      </div>
    </div>
  );
};

export { Navigation };
