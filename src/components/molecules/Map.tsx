import mapimg from "../../assets/mapimg.png";
import { MdMyLocation } from "react-icons/md";
import { FiMinus, FiPlus } from "react-icons/fi";
import { HiOutlineChevronDoubleUp } from "react-icons/hi";

const Map = () => {
  return (
    <div
      className="h-full w-full bg-cover bg-center rounded-lg shadow-[0px_0px_15px_0px_#0D0A2C0A] relative"
      style={{ backgroundImage: `url(${mapimg})` }}
    >
      <div className="absolute bg-white p-4 rounded-tl-lg rounded-br-lg">
        <HiOutlineChevronDoubleUp className="text-[30px] text-[#5505D9] rotate-315 cursor-pointer" />
      </div>

      <div className="absolute bottom-2 w-full flex md:justify-center text-xs">
        <div className="bg-white px-4 py-2 rounded-lg shadow-[0px_0px_12px_0px_#00000017] flex gap-2 flex-col md:flex-row text-12 [&>*]:flex [&>*]:md:justify-center [&>*]:items-center [&>*]:gap-2">
          <div className="font-bold">Road Blocks</div>
          <div className="md:border-r border-[#D5D7DA] px-2">
            <div className="w-[16px] h-[16px] bg-[#B22421] rounded-md" />
            <div>Blocked</div>
          </div>
          <div className="md:border-r border-[#D5D7DA] px-2">
            <div className="w-[16px] h-[16px] bg-[#F38E00] rounded-md" />
            <div>Paratially Open</div>
          </div>
          <div className="px-2">
            <div className="w-[16px] h-[16px] bg-[#43A047] rounded-md" />
            <div>Open</div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-2 right-2 text-lg [&>*]:cursor-pointer text-[#5505D9]">
        <div className="bg-white px-2 py-2 rounded-lg shadow-[0px_0px_12px_0px_#00000017] flex text-12 mb-2">
          <MdMyLocation />
        </div>
        <div className="bg-white px-2 py-2 rounded-lg shadow-[0px_0px_12px_0px_#00000017] flex flex-col gap-2 ">
          <FiPlus />

          <div className="border-b border-[#D5D7DA]" />
          <FiMinus />
        </div>
      </div>
    </div>
  );
};

export { Map };
