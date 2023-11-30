// pages/index.tsx
import React from 'react';
import Header from '../components/Header';
import Card from '../components/Card';
import '../i18n';
import { useTranslation } from 'react-i18next';

const HomePage: React.FC = () => {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col items-center">
      <Header />
      <h1 className="text-2xl font-bold mb-4">{t(`${"Local information"}.name`)}</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card image="/Welcome.png" name="Welcome" />
        <Card image="/Everyday_life.png" name="Everyday life" />
        <Card image="/Health.png" name="Health" />
      </div>
    </div>
  );
};

export default HomePage;