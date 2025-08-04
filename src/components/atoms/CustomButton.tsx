type buttonProps = {
  children: React.ReactNode;
};

const Button = ({ children }: buttonProps) => {
  return (
    <button className="border border-[#5505D9] bg-[#5505D9] cursor-pointer text-white font-bold p-2 h-[32px] rounded">
      {children}
    </button>
  );
};

export { Button };
