// components/Header.tsx
import React from 'react';
import { useTranslation } from 'react-i18next';
import { UserCircleIcon, GlobeAltIcon } from '@heroicons/react/24/solid';
import Link from 'next/link';

const Header: React.FC = () => {
    const { i18n } = useTranslation();

    const changeLanguage = () => {
        i18n.changeLanguage(i18n.language === 'en' ? 'de' : 'en');
    };
    return (
        <header className="flex justify-between p-4 border-b border-gray-300 w-full shadow-md">
            <div>
                <img src="/app-logo.png" alt="Logo" className="h-8" />
            </div>
            <div className="space-x-4">
                <Link href="/login">
                    <UserCircleIcon className="h-6 w-6 text-gray-500 inline cursor-pointer" />
                </Link>
                <button onClick={changeLanguage}>
                    <GlobeAltIcon className="h-6 w-6 text-gray-500 inline" />
                </button>
            </div>
        </header>
    );
};

export default Header;