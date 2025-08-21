import { HomeHeader } from './components/home-header';

export const HomeScreen = () => {
  return (
    <div className="w-full grow bg-inherit flex items-center justify-center">
      <div className="grid grid-cols-12 w-full p-8 h-full">
        <HomeHeader className="col-span-12" />
        <div className=""></div>
      </div>
    </div>
  );
};
