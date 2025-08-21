import { FC, ReactNode } from 'react';

type HomeCardProps = {
  className: string;
  title: string;
  icon: ReactNode;
  content: string;
  caption: string;
};

export const HomeCard: FC<HomeCardProps> = ({ className, caption, content, icon, title }) => {
  return (
    <div className={`flex flex-col justify-between bg-neutral-900 h-[150px] p-4 rounded border border-neutral-800 ${className}`}>
      <div className="w-full flex justify-between items-center">
        <h3 className="text-white text-base">{title}</h3>
        {icon}
      </div>
      <div className="flex flex-col justify-start gap-2">
        <p className="text-neutral-600 text-2xl font-medium">{content}</p>
        <p className="text-neutral-400 text-sm font-normal">{caption}</p>
      </div>
    </div>
  );
};
