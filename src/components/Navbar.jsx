import React, { useState } from 'react';
import { Menu, Bell, User, LogOut, Settings } from 'lucide-react';
import Button from './Button';

import Tooltip from './Tooltip';

const Navbar = ({ onMenuClick }) => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  return (
    <header className="bg-gradient-to-r from-white via-purple-50 to-indigo-50 shadow-lg border-b border-purple-200 backdrop-blur-sm">
      <div className="flex items-center justify-between h-16 px-4 lg:px-6">
        {/* Mobile menu button */}
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          onClick={onMenuClick}
        >
          <Menu className="h-6 w-6" />
        </Button>

        {/* Page title - hidden on mobile */}
        <div className="hidden lg:block">
        </div>

        {/* Right side */}
        <div className="flex items-center space-x-4">


          {/* Notifications */}

          {/* Profile dropdown */}
          <div className="relative">
            <Tooltip content="Profile menu" position="bottom">
              <Button
                variant="ghost"
                className="flex items-center space-x-2 px-3"
                onClick={() => setIsProfileOpen(!isProfileOpen)}
              >
                <div className="h-8 w-8 bg-gradient-to-br from-purple-500 via-pink-500 to-indigo-500 rounded-full flex items-center justify-center shadow-md">
                  <User className="h-4 w-4 text-white" />
                </div>
                <span className="hidden md:block text-sm font-medium text-gray-700">
                  أحمد نادي
                </span>
              </Button>
            </Tooltip>

            {/* Dropdown menu */}
            {isProfileOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-gradient-to-br from-white via-purple-50 to-indigo-50 rounded-xl shadow-xl py-2 z-100 border border-purple-200 backdrop-blur-sm">
                <a
                  href="#"
                  className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-purple-100 hover:to-indigo-100 hover:text-purple-700 rounded-lg mx-2 transition-all duration-200"
                >
                  <User className="ml-3 h-4 w-4" />
                  الملف الشخصي
                </a>
                <a
                  href="#"
                  className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-purple-100 hover:to-indigo-100 hover:text-purple-700 rounded-lg mx-2 transition-all duration-200"
                >
                  <Settings className="ml-3 h-4 w-4" />
                  الإعدادات
                </a>
                <hr className="my-2 border-purple-200" />
                <a
                  href="#"
                  className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-red-100 hover:to-pink-100 hover:text-red-700 rounded-lg mx-2 transition-all duration-200"
                >
                  <LogOut className="ml-3 h-4 w-4" />
                  تسجيل الخروج
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;