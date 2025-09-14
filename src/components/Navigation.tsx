import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import Logo from "../assets/todo_icon.png"

interface NavItem {
  path: string;
  label: string;  
}

const Navigation = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems: NavItem[] = [
    {
      path: '/',
      label: 'Task List',
    },
    {
      path: '/calendar',
      label: 'Calendar',
    },
    {
      path: '/analytics',
      label: 'Analytics',     
    },
  ];
  
  return (
    <nav className="bg-white shadow">
      <div className="container mx-auto px-4">
        <div className="flex justify-between h-16">
          <div className="flex">
            <NavLink 
              to="/"
              className="flex-shrink-0 flex items-center hover:opacity-80 transition-opacity"
            >
              <img
                className="h-8 w-auto"
                src={Logo}
                alt="Study Time logo"
              />
              <span className="ml-2 text-lg font-bold text-gray-900">StudyTime</span>
            </NavLink>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:space-x-4">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => `
                  px-3 py-2 rounded-md text-sm font-medium flex items-center
                  ${isActive 
                    ? 'bg-blue-100 text-blue-700' 
                    : 'text-gray-700 hover:bg-gray-100'}
                `}
              >
                {item.label}
              </NavLink>
            ))}
          </div>
          
          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <button
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
              aria-expanded="false"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <span className="sr-only">Open main menu</span>
              {isMobileMenuOpen ? (
                <span className="block text-lg">✕</span>
              ) : (
                <span className="block text-lg">☰</span>
              )}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden">
          <div className="pt-2 pb-3 space-y-1">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => `
                  flex px-3 py-2 rounded-md text-base font-medium items-center
                  ${isActive 
                    ? 'bg-blue-100 text-blue-700' 
                    : 'text-gray-700 hover:bg-gray-100'}
                `}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
