import HeaderCounter from './HeaderCounter';
import { useTheme } from '../contexts/theme/useTheme';
import { Link } from 'react-router';

const Header = () => {
  const { isDark } = useTheme();

  return (
    <header
      className={`flex justify-between items-center gap-2 p-2 ${isDark ? 'bg-black text-white' : 'bg-white text-black'}`}
    >
      <div className="logo">LOGO</div>
      <nav>
        <ul className="flex gap-5 items-center">
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/products">Products</Link>
          </li>
          <li>
            <Link to="/products/cart">Cart</Link>
          </li>
        </ul>
      </nav>
      <HeaderCounter />
      <div>
        <h3>Theme: {isDark ? 'DARK' : 'LIGHT'}</h3>
      </div>
    </header>
  );
};

export default Header;
