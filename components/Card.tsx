// components/Card.tsx
import React from 'react';
import { useTranslation } from 'react-i18next';
import Link from 'next/link';

interface CardProps {
    image: string;
    name: string;
}

const Card: React.FC<CardProps> = ({ image, name }) => {
    const { t, i18n } = useTranslation();
    const translationExists = i18n.exists(`${name}.name`);
    const displayName = translationExists ? t(`${name}.name`) : name;

    return (
        <Link href={`/${encodeURIComponent(name)}`}>
            <div className="flex flex-col items-center">
                <div className="p-4 rounded-lg w-64 h-64 flex items-center justify-center">
                    <img src={image} alt={displayName} className="w-full h-full object-cover" />
                </div>
                <h2 className="font-bold text-xl mt-2">{displayName}</h2>
            </div>
        </Link>
    );
};

export default Card;