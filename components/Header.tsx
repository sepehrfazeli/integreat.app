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
    const [showLanguageMenu, setShowLanguageMenu] = useState(false);
    const { t } = useTranslation();

    const changeLanguage = (lang: string) => {
        i18n.changeLanguage(lang);
        dispatch(setLanguage(lang));
        setShowLanguageMenu(false);
    };

    const handleLogout = () => {
        dispatch(logout());
        setShowMenu(false);
    };

    return (
        <header className="sticky top-0 z-50 backdrop-blur-md relative flex justify-between p-4 border-b border-gray-300 w-full shadow-md">
            <Link href="/">
                <div>
                    <img src="/app-logo.png" alt="Logo" className="h-8" />
                </div>
            </Link>
            <div className="space-x-4">
                {user.isLoggedIn ? (
                    <>
                        <span className="px-3 py-1 rounded text-white bg-gray-500">{user.username}</span>
                        <UserCircleIcon
                            onClick={() => setShowMenu(!showMenu)}
                            className="h-6 w-6 text-gray-500 inline cursor-pointer"
                        />
                        {showMenu && (
                            <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 divide-y divide-gray-100 rounded-md shadow-lg">
                                {user.username === 'admin' && (
                                    <div className="px-4 py-3">
                                        <Link href="/AdminPage">
                                            <p className="text-sm cursor-pointer">Admin Page</p>
                                        </Link>
                                    </div>
                                )}
                                <div className="px-4 py-3">
                                    <p onClick={handleLogout} className="text-sm cursor-pointer">{t(`logout.name`)}</p>
                                </div>
                            </div>
                        )}
                    </>
                ) : (
                    <Link href="/login">
                        <UserCircleIcon className="h-6 w-6 text-gray-500 inline cursor-pointer" />
                    </Link>
                )}
                <div className="relative inline-block text-left">
                    <div>
                        <button onClick={() => setShowLanguageMenu(!showLanguageMenu)}  type="button" >
                            <GlobeAltIcon className="h-6 w-6 text-gray-500 inline   ml-2" />
                            <span className="ml-2">{i18n.language.toUpperCase()}</span>
                        </button>
                    </div>

                    {showLanguageMenu && (
                        <div className="origin-top-right absolute right-0 mt-2 w-25 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5">
                            <div className="py-1" role="menu" aria-orientation="vertical" aria-labelledby="options-menu">
                                <button onClick={() => changeLanguage('en')} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" role="menuitem">English</button>
                                <button onClick={() => changeLanguage('de')} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" role="menuitem">Deutsch</button>
                                <button onClick={() => changeLanguage('fr')} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100" role="menuitem">Français</button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Header;