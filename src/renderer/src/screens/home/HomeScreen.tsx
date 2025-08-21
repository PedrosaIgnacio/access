import { Car, CheckCircle, File, LucideMessageCircleWarning, Scan, Timer, Users } from 'lucide-react';
import { HomeHeader } from './components/home-header';
import { HomeCard } from './components/home-card';
import { HomeButtonCard } from './components/home-button-card';
import { RecentActivity } from './components/recent-activity';

export const HomeScreen = () => {
  return (
    <div className="w-full grow bg-inherit flex items-start justify-center">
      <div className="grid grid-cols-12 w-full p-8 gap-8">
        <HomeHeader className="col-span-12" />
        <HomeButtonCard text={'Escanear DNI'} icon={<Scan size={32} className="text-neutral-400" />} className={'col-span-3'} />
        <HomeButtonCard text={'Registrar Vehículo'} icon={<Car size={32} className="text-neutral-400" />} className={'col-span-3'} />
        <HomeButtonCard text={'Gestionar Visitas'} icon={<Users size={32} className="text-neutral-400" />} className={'col-span-3'} />
        <HomeButtonCard text={'Reportes'} icon={<File size={32} className="text-neutral-400" />} className={'col-span-3'} />
        <HomeCard
          className="col-span-3"
          title={'Ingresos hoy'}
          icon={<Timer size={16} className="text-neutral-400" />}
          content={'24'}
          caption={'+12% desde Ayer'}
        />
        <HomeCard
          className="col-span-3"
          title={'Visitantes actuales'}
          icon={<Users size={16} className="text-neutral-400" />}
          content={'8'}
          caption={'Dentro del barrio'}
        />
        <HomeCard
          className="col-span-3"
          title={'Ingresos hoy'}
          icon={<LucideMessageCircleWarning size={16} className="text-neutral-400" />}
          content={'3'}
          caption={'Requieren autorizacion'}
        />
        <HomeCard
          className="col-span-3"
          title={'Total autorizados'}
          icon={<CheckCircle size={16} className="text-green-400" />}
          content={'156'}
          caption={'En base de datos'}
        />
        <RecentActivity className="col-span-12" />
      </div>
    </div>
  );
};
