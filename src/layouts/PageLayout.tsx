import Header from '../components/Header';
import Footer from '../components/Footer';
import { Outlet } from 'react-router';
import { useTheme } from '../contexts/theme/useTheme';
import { Toaster } from 'react-hot-toast';

const PageLayout = () => {
  const { isDark } = useTheme();

  return (
    <div>
      <Header />

      <main
        className={`container mx-auto my-4 p-8 ${isDark ? 'bg-gray-800 text-white' : 'bg-white text-black'}`}
      >
        <Outlet />
      </main>

      <Toaster toastOptions={{ className: 'text-sm' }} />

      <Footer />
    </div>
  );
};

export default PageLayout;
