// pages/index.tsx
import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import Card from '../components/Card';
import '../i18n';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { RootState } from '../redux/store';

interface CardData {
  title: string;
  content: string;
  visibility: string;
  imgDir: string;
}

const HomePage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const user = useSelector((state: RootState) => state.user);
  const [cards, setCards] = useState<CardData[]>([]);

  useEffect(() => {
    const fetchCards = async () => {
      const response = await fetch(`/api/getCards?language=${i18n.language}`);
      const data = await response.json();
      setCards(data);
    };

    fetchCards();
  }, [i18n.language]);

  return (
    <div className="flex flex-col items-center bg-schema-bg min-h-screen text-black">
      <Header />
      <h1 className="text-4xl font-bold mb-4 mt-8">{t(`${"Local information"}.name`)}</h1>
      <div className="flex flex-wrap justify-center">
        {cards
          .filter(card => card.visibility === 'Guests' || (card.visibility === 'Registered users' && user.isLoggedIn))
          .map(card => (
            <Card key={card.title} image={card.imgDir} name={card.title} />
          ))}
      </div>
    </div>
  );
};

export default HomePage;