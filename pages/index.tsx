// pages/index.tsx
import React from 'react';
import Header from '../components/Header';
import Card from '../components/Card';
import '../i18n';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { RootState } from '../redux/store';

const HomePage: React.FC = () => {
  const { t } = useTranslation();
  const user = useSelector((state: RootState) => state.user);

  return (
    <div className="flex flex-col items-center bg-gray-200 min-h-screen text-black">
      <Header />
      <h1 className="text-4xl font-bold mb-4 mt-8">{t(`${"Local information"}.name`)}</h1>
      <div className="flex flex-wrap justify-center">
        <Card image="/Welcome.png" name="Welcome" />
        {user.isLoggedIn && (
          <>
            <Card image="/Everyday_life.png" name="Everyday life" />
            <Card image="/Health.png" name="Health" />
          </>
        )}
      </div>
    </div>
  );
};

export default HomePage;