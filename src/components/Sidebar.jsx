import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Home, 
  Lightbulb, 
  Target, 
  FolderOpen, 
  CheckCircle, 
  Lock,
  Menu,
  X
} from 'lucide-react';
import { cn } from '../utils/cn';

const navigation = [
  { name: 'Dashboard', href: '/', icon: Home },
  { name: 'أفكاري', href: '/ideas', icon: Lightbulb },
  { name: 'أهدافي الشهرية', href: '/goals', icon: Target },
  { name: 'مشاريعي الخاصة', href: '/projects', icon: FolderOpen },
  { name: 'كلمتي السرية', href: '/secret-words', icon: Lock },
];

const Sidebar = ({ isOpen, onClose }) => {
  const location = useLocation();

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => onClose()}
        />
      )}
      
      {/* Sidebar */}
      <div className={cn(
        'fixed inset-y-0 left-0 z-50 w-64 bg-gradient-to-b from-white via-purple-50 to-indigo-50 border-r border-purple-200 transform transition-all duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 shadow-xl lg:shadow-lg backdrop-blur-sm',
        isOpen ? 'translate-x-0' : '-translate-x-full'
      )}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-between h-16 px-6 border-b border-purple-200 bg-gradient-to-r from-purple-100 to-indigo-100">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-500 via-pink-500 to-indigo-500 rounded-lg flex items-center justify-center shadow-md">
                <span className="text-white font-bold text-sm">PD</span>
              </div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">لوحة التحكم</h1>
            </div>
            <button
              onClick={() => onClose()}
              className="lg:hidden p-2 rounded-md text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 transition-colors duration-200"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        
        <nav className="mt-8 px-4">
          <ul className="space-y-2">
            {navigation.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <li key={item.name}>
                  <Link
                    to={item.href}
                    className={cn(
                      'sidebar-item flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-300 group',
                      isActive
                        ? 'bg-gradient-to-r from-purple-100 via-pink-100 to-indigo-100 text-purple-700 border-r-4 border-purple-500 shadow-lg transform scale-100'
                        : 'text-neutral-600 hover:bg-gradient-to-r hover:from-purple-50 hover:to-indigo-50 hover:text-purple-700 hover:shadow-md hover:scale-100'
                    )}
                    onClick={() => onClose()}
                  >
                    <item.icon className={cn(
                      'ml-3 h-5 w-5 transition-all duration-300 mr-3',
                      isActive
                        ? 'text-purple-600 drop-shadow-sm'
                        : 'text-neutral-400 group-hover:text-purple-500 group-hover:drop-shadow-sm'
                    )} />
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </div>
    </>
  );
};

export default Sidebar;