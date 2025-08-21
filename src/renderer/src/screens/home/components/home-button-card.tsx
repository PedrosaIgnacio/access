import React, { FC, ReactNode } from 'react';

type HomeButtonCardProps = {
  text: string;
  icon: ReactNode;
  className: string;
};

export const HomeButtonCard: FC<HomeButtonCardProps> = ({ className, icon, text }) => {
  return (
    <button
      className={`flex flex-col items-center justify-center rounded border border-neutral-800 hover:bg-neutral-800 cursor-pointer transition-all delay-75 p-4 ${className}`}
    >
      {icon}
      <h3 className="text-neutral-300 text-lg font-medium">{text}</h3>
    </button>
  );
};
