// App.jsx - Root Application Component
import { RouterProvider } from 'react-router-dom';
import { useEffect, useState } from 'react';
import router from './router/Router.jsx';

/**
 * App - Root component that provides the router and manages theme state.
 * Theme preference is persisted in localStorage.
 */
function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('tn-theme') || 'light';
  });

  // Apply theme attribute to document root
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('tn-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <RouterProvider
      router={router}
      future={{ v7_startTransition: true }}
      // Pass theme context via router state — components use window attribute
    />
  );
}

export default App;
