import { Outlet, useMatches } from 'react-router-dom';
import Header from '../components/layout/Header';

const MainLayout = () => {
  const matches = useMatches();
  const currentRoute = matches[matches.length - 1];

  const headerConfig = currentRoute.handle?.header || {};
  const footerConfig = currentRoute.handle?.footer || {};

  return (
    <>
      <Header {...headerConfig} />
      <Outlet context={{ footerConfig }} />
    </>
  );
};

export default MainLayout;
