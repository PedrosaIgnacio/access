import { LoginScreen } from '@renderer/screens/auth/login/LoginScreen';
import { HomeScreen } from '@renderer/screens/home/HomeScreen';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/home" element={<HomeScreen />} />
        <Route path="/auth/login" element={<LoginScreen />} />
        <Route path="*" element={<Navigate to={'/home'} />} />
      </Routes>
    </BrowserRouter>
  );
};
