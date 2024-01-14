// components/Header.tsx
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { UserCircleIcon, GlobeAltIcon } from '@heroicons/react/24/solid';
import Link from 'next/link';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '../redux/store';
import { logout } from '../redux/userSlice';
import { setLanguage } from '../redux/languageSlice';

const Header: React.FC = () => {
    const { i18n } = useTranslation();
    const user = useSelector((state: RootState) => state.user);
    const dispatch = useDispatch<AppDispatch>();
    const [showMenu, setShowMenu] = useState(false);

    // const changeLanguage = () => {
    //     i18n.changeLanguage(i18n.language === 'en' ? 'de' : 'en');
    // };
    
    const changeLanguage = () => {
        const newLanguage = i18n.language === 'en' ? 'de' : 'en';
        i18n.changeLanguage(newLanguage);
        dispatch(setLanguage(newLanguage));
    };

    const handleLogout = () => {
        dispatch(logout());
        setShowMenu(false);
    };

    return (
        <header className="relative flex justify-between p-4 border-b border-gray-300 w-full shadow-md">
            <div>
                <img src="/app-logo.png" alt="Logo" className="h-8" />
            </div>
            <div className="space-x-4">
                {user.isLoggedIn ? (
                    <>
                        <span>{user.username}</span>
                        <UserCircleIcon
                            onClick={() => setShowMenu(!showMenu)}
                            className="h-6 w-6 text-gray-500 inline cursor-pointer"
                        />
                        {showMenu && (
                            <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 divide-y divide-gray-100 rounded-md shadow-lg">
                                <div className="px-4 py-3">
                                    <Link href="/AdminPage">
                                        <p className="text-sm cursor-pointer">Admin Page</p>
                                    </Link>
                                </div>
                                <div className="px-4 py-3">
                                    <p onClick={handleLogout} className="text-sm cursor-pointer">Logout</p>
                                </div>
                            </div>
                        )}
                    </>
                ) : (
                    <Link href="/login">
                        <UserCircleIcon className="h-6 w-6 text-gray-500 inline cursor-pointer" />
                    </Link>
                )}
                <button onClick={changeLanguage}>
                    <GlobeAltIcon className="h-6 w-6 text-gray-500 inline" />
                </button>
            </div>
        </header>
    );
};

export default Header;