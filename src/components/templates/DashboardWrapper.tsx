import { Navigation } from "../organisms";

type DashboardWrapperProps = {
  children: React.ReactNode;
};

const DashboardWrapper = ({ children }: DashboardWrapperProps) => {
  return (
    <div className="h-screen w-screen bg-[#F4F7F9] flex">
      <Navigation />
      <div className="flex-1 p-6 h-screen overflow-auto">{children}</div>
    </div>
  );
};

export { DashboardWrapper };
