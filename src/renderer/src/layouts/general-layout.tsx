import { AppFrame } from '@renderer/components/app-frame';
import React, { FC, JSX } from 'react';

type AppLayoutProps = {
  children: JSX.Element;
};

export const AppLayout: FC<AppLayoutProps> = ({ children }) => {
  console.log('Hola')
  return (
    <div className="flex flex-col w-full min-h-screen">
      <AppFrame />
      <div className="flex grow bg-neutral-950">{children}</div>
    </div>
  );
};
