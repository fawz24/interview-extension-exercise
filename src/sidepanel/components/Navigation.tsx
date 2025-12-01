import { Link, useLocation, matchPath } from 'react-router-dom';
import type { NavItem } from '../types/navigation';

const navItems: NavItem[] = [
  { path: '/', label: 'Home', disabled: false },
  { path: '/buyers/:id', label: 'Buyer', disabled: true },
  {
    path: '/offers/:id',
    label: 'Offer',
    disabled: true,
  },
];

export const Navigation = () => {
  const location = useLocation();

  return (
    <nav className="border-b border-white-alpha-200 bg-indigo">
      <div className="flex">
        {navItems.map((item) => {
          const isActive = matchPath(item.path, location.pathname);

          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={(e) => {
                if (item.disabled) {
                  e.preventDefault();
                  e.stopPropagation();
                  return;
                }

                void chrome.runtime.sendMessage({
                  type: 'navigate',
                  path: item.path,
                });
              }}
              className={`px-6 py-3 text-sm font-medium transition-colors ${
                item.disabled ? 'cursor-not-allowed opacity-50' : ''
              } ${
                isActive
                  ? 'text-primary border-b-2 border-primary opacity-100'
                  : 'text-muted hover:text-foreground'
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
};
