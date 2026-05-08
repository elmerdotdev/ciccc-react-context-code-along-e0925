import { useCount } from '../contexts/count/useCount';
import { useTheme } from '../contexts/theme/useTheme';

const Footer = () => {
  const { count } = useCount();
  const { isDark, setIsDark } = useTheme();

  return (
    <footer
      className={`container mx-auto p-4 ${isDark ? 'bg-slate-900 text-white' : 'bg-white text-black'} text-center`}
    >
      <p>
        Copyright {new Date().getFullYear()}. All right reserved.
        <strong>Current count: {count}</strong>
      </p>
      <button
        className="border px-2 py-1 hover:bg-white hover:text-black cursor-pointer transition-colors"
        onClick={() => setIsDark((curr) => !curr)}
      >
        Toggle Theme
      </button>
    </footer>
  );
};

export default Footer;
