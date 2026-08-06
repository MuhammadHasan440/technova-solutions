// Router.jsx - Application Router Configuration
import { createBrowserRouter } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout.jsx';
import Home from '../pages/Home/Home.jsx';
import About from '../pages/About/About.jsx';
import Services from '../pages/Services/Services.jsx';
import Contact from '../pages/Contact/Contact.jsx';
import Users from '../pages/Users/Users.jsx';
import NotFound from '../pages/NotFound/NotFound.jsx';

/**
 * createBrowserRouter-based router configuration.
 * Uses nested routes with MainLayout as the parent layout (Outlet).
 */
const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    errorElement: <NotFound />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'about',
        element: <About />,
      },
      {
        path: 'services',
        element: <Services />,
      },
      {
        path: 'contact',
        element: <Contact />,
      },
      {
        path: 'users',
        element: <Users />,
      },
      {
        path: '*',
        element: <NotFound />,
      },
    ],
  },
]);

export default router;
