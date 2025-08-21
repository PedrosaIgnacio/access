import { LogOut, Shield } from 'lucide-react';
import { FC, useEffect, useState } from 'react';

type HomeHeaderProps = {
  className: string;
};

const getTime = (date: Date) => {
  return date.toLocaleString('ES-AR', {
    minute: '2-digit',
    hour: '2-digit',
    second: '2-digit',
  });
};

export const HomeHeader: FC<HomeHeaderProps> = ({ className }) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentDate(new Date());
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className={`w-full h-24 bg-neutral-900 border rounded border-neutral-800 p-4 flex items-center justify-between ${className}`}>
      <div className="flex gap-4 items-center">
        <Shield size={40} className="text-neutral-700" />
        <div className="flex flex-col">
          <h1 className="text-2xl font-bold text-white">Control de Acceso</h1>
          <h3 className="text-lg font-normal text-neutral-500">Panel de Control</h3>
        </div>
      </div>
      <div className="flex gap-4 items-center">
        <div className="flex flex-col">
          <p className="font-medium text-neutral-400">{getTime(currentDate)}</p>
        </div>
        <button className="px-4 py-2 bg-neutral-950 text-white rounded border border-neutral-800 flex gap-2 items-center">
          <LogOut size={15} />
          Salir
        </button>
      </div>
    </div>
  );
};
