type CardProps = {
  children: React.ReactNode;
};

const Card = ({ children }: CardProps) => {
  return (
    <div className="bg-white rounded-lg p-4 shadow-[0px_0px_15px_0px_#0D0A2C0A] h-full">
      {children}
    </div>
  );
};

export { Card };
