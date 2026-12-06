import { Outlet } from 'react-router';

import { BottomNavBar } from '../navigation/BottomNavBar';
export const BottomTabLayout = () => {
  return (
    <>
      <Outlet />
      <BottomNavBar />
    </>
  );
};
