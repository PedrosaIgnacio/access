import { FC } from 'react';

type HomeCardProps = {
  className: string;
};

export const HomeCard: FC<HomeCardProps> = ({ className }) => {
  return <div className={`${className}`}></div>;
};
