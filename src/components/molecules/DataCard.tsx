import { Card } from "../atoms";

type DataCardProps = {
  title: string;
  amount: number;
  icon: React.ReactNode;
};

const DataCard = ({ title, amount, icon }: DataCardProps) => {
  return (
    <Card>
      <div className="flex justify-between gap-4">
        <div className="flex-1">
          <h2 className="text-4xl font-bold mb-4">{amount}</h2>
          <p className="text-[#717680] text-sm">{title}</p>
        </div>
        <div className="h-[28px] w-[28px] bg-[#E9F6EA] text-[#43A047] flex justify-center items-center rounded-2xl">
          {icon}
        </div>
      </div>
    </Card>
  );
};

export { DataCard };
