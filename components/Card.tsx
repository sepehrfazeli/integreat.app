// components/Card.tsx
import React from 'react';
import { useTranslation } from 'react-i18next';

interface CardProps {
    image: string;
    name: string;
}

const Card: React.FC<CardProps> = ({ image, name }) => {
    const { t } = useTranslation();
    return (
        <div className="flex flex-col items-center">
            <div className="p-4 rounded-lg w-64 h-64 flex items-center justify-center">
                <img src={image} alt={t(`${name}.name`)} className="w-full h-full object-cover" />
            </div>
            <h2 className="font-bold text-xl mt-2">{t(`${name}.name`)}</h2>
        </div>
    );
};

export default Card;