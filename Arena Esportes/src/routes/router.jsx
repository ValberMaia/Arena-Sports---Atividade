import { createBrowserRouter } from 'react-router-dom';

import Home from '../pages/Home/Home';
import Register from '../pages/Register/Register';
import Bulletin from '../pages/Bulletin/Bulletin';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/cadastro',
    element: <Register />,
  },
  {
    path: '/mural',
    element: <Bulletin />,
  },
]);

export default router;