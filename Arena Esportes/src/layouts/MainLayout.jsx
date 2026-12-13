import { Outlet, useMatches } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';

const MainLayout = () => {
  const matches = useMatches();

  const currentRoute = matches[matches.length - 1];

  const headerConfig = currentRoute.handle?.header || {};
  const footerConfig = currentRoute.handle?.footer || {};

  const layoutContext = {
    navigationItems: [
      { label: 'Início', path: '/' },
      { label: 'Cadastro', path: '/cadastro' },
      { label: 'Comunicados', path: '/comunicados' },
    ],
  };

  return (
    <>
      <Header {...headerConfig} />

      <Outlet context={layoutContext} />

      <Footer {...footerConfig} />
    </>
  );
};

export default MainLayout;