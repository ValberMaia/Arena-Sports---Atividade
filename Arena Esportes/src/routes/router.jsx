import { createBrowserRouter } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Home from '../pages/Home/Home';
import Register from '../pages/Register/Register';
import Announcements from '../pages/Announcements/Announcements';

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,
        handle: {
          header: {
            currentPage: 'PÁGINA INICIAL',
          },
        },
      },
      {
        path: 'cadastro',
        element: <Register />,
        handle: {
          header: {
            currentPage: 'CADASTRO DE CLIENTES',
          },
        },
      },
      {
        path: 'comunicados',
        element: <Announcements />,
        handle: {
          header: {
            currentPage: 'COMUNICADOS E TORNEIOS',
          },
        },
      },
    ],
  },
]);

export default router;