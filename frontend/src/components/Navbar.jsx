import { Link, NavLink } from 'react-router-dom';

const navigation = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Experience', path: '/experience' },
  { name: 'Projects', path: '/projects' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  return (
    <header className="w-full bg-white border-b border-gray-100">
      <nav className="max-w-7xl mx-auto px-8 py-5 flex items-center justify-between">

        {/* Logo and Name */}
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#202c3c] rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">DB</span>
          </div>

          <span className="text-xl font-semibold tracking-tight text-[#202c3c]">
            Dan Brody
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          {navigation.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `text-sm transition-colors duration-200 ${
                  isActive
                    ? 'text-[#202c3c] font-semibold'
                    : 'text-gray-500 hover:text-[#202c3c]'
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </div>

      </nav>
    </header>
  );
}